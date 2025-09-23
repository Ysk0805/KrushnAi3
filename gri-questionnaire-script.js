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
                    'management': 'Topic management disclosures',
                    '201-1': 'Direct economic value generated and distributed (EVG&D)',
                    '201-2': 'Financial implications and other risks and opportunities due to climate change',
                    '201-3': 'Defined benefit plan obligations and other retirement plans',
                    '201-4': 'Financial assistance received from government'
                }
            },
            'gri-202': {
                name: 'GRI 202 – Market Presence 2016',
                disclosures: {
                    'management': 'Topic management disclosures',
                    '202-1': 'Ratios of standard entry-level wage by gender compared to local minimum wage',
                    '202-2': 'Proportion of senior management hired from the local community'
                }
            },
            'gri-203': {
                name: 'GRI 203 – Indirect Economic Impacts 2016',
                disclosures: {
                    'management': 'Topic management disclosures',
                    '203-1': 'Infrastructure investments and services supported',
                    '203-2': 'Significant indirect economic impacts'
                }
            },
            'gri-205': {
                name: 'GRI 205 – Anti-corruption 2016',
                disclosures: {
                    'management': 'Topic management disclosures',
                    '205-1': 'Operations assessed for risks related to corruption',
                    '205-2': 'Communication and training about anti-corruption policies and procedures',
                    '205-3': 'Confirmed incidents of corruption and actions taken'
                }
            },
            'gri-206': {
                name: 'GRI 206 – Anti-competitive Behavior 2016',
                disclosures: {
                    'management': 'Topic management disclosures',
                    '206-1': 'Legal actions for anti-competitive behavior, anti-trust, and monopoly practices'
                }
            },
            'gri-207': {
                name: 'GRI 207 – Tax 2019',
                disclosures: {
                    'management': 'Topic management disclosures',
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
                    'management': 'Topic management disclosures',
                    '301-1': 'Materials used by weight or volume',
                    '301-2': 'Recycled input materials used',
                    '301-3': 'Reclaimed products and their packaging materials'
                }
            },
            'gri-302': {
                name: 'GRI 302 – Energy 2016',
                disclosures: {
                    'management': 'Topic management disclosures',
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
                    'management': 'Topic management disclosures',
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
                    'management': 'Topic management disclosures',
                    '304-1': 'Operational sites owned, leased, managed in, or adjacent to, protected areas and areas of high biodiversity value outside protected areas',
                    '304-2': 'Significant impacts of activities, products, and services on biodiversity',
                    '304-3': 'Habitats protected or restored',
                    '304-4': 'IUCN Red List species and national conservation list species with habitats in areas affected by operations'
                }
            },
            'gri-305': {
                name: 'GRI 305 – Emissions 2016',
                disclosures: {
                    'management': 'Topic management disclosures',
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
            'gri-306-old': {
                name: 'GRI 306 – Effluents and Waste 2016',
                disclosures: {
                    '306-1': 'Waste by type and disposal method',
                    '306-2': 'Waste by hazardousness',
                    '306-3': 'Significant spills',
                    '306-4': 'Transport of hazardous waste',
                    '306-5': 'Waste diverted from disposal and waste directed to disposal'
                }
            },
            'gri-308': {
                name: 'GRI 308 – Supplier Environmental Assessment 2016',
                disclosures: {
                    'management': 'Topic management disclosures',
                    '308-1': 'New suppliers that were screened using environmental criteria',
                    '308-2': 'Negative environmental impacts in the supply chain and actions taken'
                }
            },
            'gri-101-bio': {
                name: 'GRI 101 – Biodiversity 2024',
                disclosures: {
                    'management': 'Topic management disclosures',
                    '101-4': 'Significant interactions with biodiversity (impacts & dependencies)',
                    '101-5': 'Locations with biodiversity impacts',
                    '101-6': 'Direct drivers of biodiversity loss and your response',
                    '101-7': 'Changes in the state of biodiversity',
                    '101-8': 'Ecosystem services affected or relied upon'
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
                    'management': 'Topic management disclosures',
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
                    'management': 'Topic management disclosures',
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
    },
    'gri-sector': {
        name: 'Additional Sector Disclosures',
        standards: {
            'gri-oil-gas-sector': {
                name: 'Oil and Gas Sector',
                disclosures: {
                    'ghg-emissions': 'GHG emissions',
                    'climate-adaptation': 'Climate adaptation, resilience, and transition',
                    'air-emissions': 'Air emissions',
                    'biodiversity': 'Biodiversity',
                    'waste': 'Waste',
                    'water-effluents': 'Water and effluents',
                    'closure-rehabilitation': 'Closure and rehabilitation',
                    'asset-integrity': 'Asset integrity and critical incident management',
                    'economic-impacts': 'Economic impacts',
                    'local-communities': 'Local communities',
                    'land-resource-rights': 'Land and resource rights',
                    'indigenous-rights': 'Rights of indigenous peoples',
                    'conflict-security': 'Conflict and security',
                    'anti-corruption': 'Anti-corruption',
                    'payments-governments': 'Payments to governments',
                    'public-policy': 'Public Policy'
                }
            },
            'gri-mining-sector': {
                name: 'Mining Sector',
                disclosures: {
                    'mining-ghg-emissions': 'GHG emissions',
                    'mining-climate-adaptation': 'Climate adaptation and resilience',
                    'mining-air-emissions': 'Air emissions',
                    'mining-biodiversity': 'Biodiversity',
                    'mining-waste': 'Waste',
                    'mining-tailings': 'Tailings',
                    'mining-water-effluents': 'Water and effluents',
                    'mining-closure-rehabilitation': 'Closure and rehabilitation',
                    'mining-critical-incident': 'Critical incident management',
                    'mining-economic-impacts': 'Economic impacts',
                    'mining-local-communities': 'Local communities',
                    'mining-land-resource-rights': 'Land and resource rights',
                    'mining-indigenous-rights': 'Rights of indigenous peoples',
                    'mining-artisanal-mining': 'Artisanal and small-scale mining',
                    'mining-security-practices': 'Security practices',
                    'mining-ohs': 'Occupational health and safety',
                    'mining-freedom-association': 'Freedom of association and collective bargaining',
                    'mining-non-discrimination': 'Non-discrimination and equal opportunity',
                    'mining-anti-corruption': 'Anti-corruption',
                    'mining-payments-governments': 'Payments to governments',
                    'mining-public-policy': 'Public policy',
                    'mining-conflict-areas': 'Conflict-affected and high-risk areas'
                }
            },
            'gri-coal-sector': {
                name: 'Coal Sector',
                disclosures: {
                    'coal-ghg-emissions': 'GHG emissions',
                    'coal-climate-adaptation': 'Climate adaptation, resilience, and transition',
                    'coal-air-emissions': 'Air emissions',
                    'coal-biodiversity': 'Biodiversity',
                    'coal-waste': 'Waste',
                    'coal-water-effluents': 'Water and effluents',
                    'coal-closure-rehabilitation': 'Closure and rehabilitation',
                    'coal-asset-integrity': 'Asset integrity and critical incident management',
                    'coal-economic-impacts': 'Economic impacts',
                    'coal-local-communities': 'Local communities',
                    'coal-land-resource-rights': 'Land and resource rights',
                    'coal-indigenous-rights': 'Rights of indigenous peoples',
                    'coal-conflict-security': 'Conflict and security',
                    'coal-anti-corruption': 'Anti-corruption',
                    'coal-payments-governments': 'Payments to governments',
                    'coal-public-policy': 'Public policy'
                }
            },
            'gri-agriculture-sector': {
                name: 'Agriculture, Aquaculture and Fishing Sector',
                disclosures: {
                    'agriculture-emissions': 'Emissions',
                    'agriculture-climate-adaptation': 'Climate adaptation and resilience',
                    'agriculture-air-emissions': 'Air emissions',
                    'agriculture-biodiversity': 'Biodiversity',
                    'agriculture-ecosystem-conversion': 'Natural ecosystem conversion',
                    'agriculture-soil-health': 'Soil health',
                    'agriculture-pesticides': 'Pesticides use',
                    'agriculture-waste': 'Waste',
                    'agriculture-food-security': 'Food security',
                    'agriculture-food-safety': 'Food safety',
                    'agriculture-animal-welfare': 'Animal health and welfare',
                    'agriculture-land-resource-rights': 'Land and resource rights',
                    'agriculture-indigenous-rights': 'Rights of indigenous peoples',
                    'agriculture-non-discrimination': 'Non-discrimination and equal opportunity',
                    'agriculture-ohs': 'Occupational health and safety',
                    'agriculture-conflict-security': 'Conflict and security',
                    'agriculture-employment-practices': 'Employment practices',
                    'agriculture-living-income': 'Living income and living wage',
                    'agriculture-economic-inclusion': 'Economic inclusion',
                    'agriculture-supply-chain': 'Supply chain traceability'
                }
            },

        }
    }
};
// Complete questions database with sample questions for major standards
let griQuestionsDB = {
    // Management Approach Questions
    'gri-201-management': [
        { id: 'gri-201-mgmt-1', question: 'Please describe the organization\'s policies and strategies related to economic performance.', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-2', question: 'How do these policies integrate with overall business strategy?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-3', question: 'Who is responsible for economic performance at the highest governance level?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-4', question: 'How is oversight of financial and economic risks conducted?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-5', question: 'What actions or programs has the organization undertaken to ensure economic sustainability and resilience (e.g., cost management, investments, diversification, sustainability integration)?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-6', question: 'What monitoring mechanisms (KPIs, dashboards, reporting systems) are in place to track economic performance?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-7', question: 'How frequently are results reviewed and by whom?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-8', question: 'How does the organization engage with stakeholders (e.g., investors, employees, regulators, communities) regarding its economic performance and impacts?', type: 'text', answer: '' }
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

    // Topic Disclosures selectors for other GRI 200 standards
    'gri-202-disclosures': [
        {
            id: 'gri-202-disc-general',
            question: 'Select the specific GRI 202 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['202-1', '202-2'],
            answer: ''
        }
    ],
    'gri-203-disclosures': [
        {
            id: 'gri-203-disc-general',
            question: 'Select the specific GRI 203 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['203-1', '203-2'],
            answer: ''
        }
    ],
    'gri-205-disclosures': [
        {
            id: 'gri-205-disc-general',
            question: 'Select the specific GRI 205 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['205-1', '205-2', '205-3'],
            answer: ''
        }
    ],
    'gri-206-disclosures': [
        {
            id: 'gri-206-disc-general',
            question: 'Select the specific GRI 206 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['206-1'],
            answer: ''
        }
    ],
    'gri-207-disclosures': [
        {
            id: 'gri-207-disc-general',
            question: 'Select the specific GRI 207 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['207-1', '207-2', '207-3', '207-4'],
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

    'gri-201-3': [
        {
            id: 'gri-201-3-q1',
            question: 'Coverage of Retirement Plans',
            type: 'table',
            tableHeaders: ['Retirement Plan Type', 'Available? (Yes/No)', '% of Employees Covered', 'Notes'],
            tableRows: [
                ['Defined contribution plans', '', '', ''],
                ['Defined benefit plans', '', '', ''],
                ['Other retirement plans', '', '', '']
            ],
            answer: []
        },
        { id: 'gri-201-3-q2', question: 'What is the current funding status of defined benefit obligations?', type: 'text', answer: '' },
        { id: 'gri-201-3-q3', question: 'How does the organization ensure long-term financial sustainability of retirement commitments?', type: 'text', answer: '' },
        { id: 'gri-201-3-q4', question: 'Who manages retirement plan assets?', type: 'text', answer: '' },
        { id: 'gri-201-3-q5', question: 'Are environmental, social, and governance (ESG) factors considered in plan investment policies?', type: 'text', answer: '' }
    ],

    'gri-201-4': [
        {
            id: 'gri-201-4-q1',
            question: 'Types of Assistance - Please disclose the following for the reporting year:',
            type: 'table',
            tableHeaders: ['Type of Assistance', 'Amount (Currency)', 'Notes/Conditions'],
            tableRows: [
                ['Tax relief/credits', '', ''],
                ['Grants/subsidies', '', ''],
                ['Investment incentives', '', ''],
                ['Export credits', '', ''],
                ['Other (please specify)', '', '']
            ],
            answer: []
        },
        { id: 'gri-201-4-q2', question: 'To what extent does the organization\'s financial sustainability depend on government assistance?', type: 'text', answer: '' },
        { id: 'gri-201-4-q3', question: 'Are there any future expectations for continued or increased financial support?', type: 'text', answer: '' }
    ],

    // Add more standards...
    'gri-302-management': [
        { id: 'gri-302-mgmt-1', question: 'Do you have a formal Energy / Energy Efficiency / Energy Management Policy? Provide title, approval authority, date and version.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-2', question: 'Does the policy commit to reduce absolute energy consumption or energy intensity (or both)? State targets, baselines and target years.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-3', question: 'Does the organisation publicly disclose its energy commitments (e.g., in sustainability report, website)? Provide links or page refs.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-4', question: 'Which governance body has oversight of energy policy and performance (Board / Sustainability Committee / Operations Committee)? Provide TOR or minute refs.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-5', question: 'Who has executive responsibility for energy (role/title) and who are the operational owners at site / plant level? Provide org chart excerpt.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-6', question: 'How often is energy performance reported to senior management / the Board (format and frequency)?', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-7', question: 'How are energy-related risks and opportunities identified and prioritized (energy security, price volatility, regulatory risk, physical risks)? Attach risk register extract.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-8', question: 'Which business units, sites or processes are material for energy reporting and why (list sites and rationale)?', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-9', question: 'Do you operate an Energy Management System (e.g., ISO 50001) or equivalent? If yes, list certified sites, scope and certificate dates.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-10', question: 'Describe internal procedures for energy planning, control, measurement and continuous improvement (e.g., M&V protocols).', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-11', question: 'What energy data do you collect and how (metering, invoices, fuel logs, telemetry)? Give the systems used (EMS, ERP, spreadsheets).', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-12', question: 'What is your organisational and operational boundary for energy reporting (which subsidiaries, JV treatment, leased assets, outsourced operations included/excluded)?', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-13', question: 'What units and conversion factors are used (kWh, GJ, litres, conversion factors source and date)? Provide master conversion file reference.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-14', question: 'Describe estimation methods used where metered data is not available (sampling, engineering estimates). Provide uncertainty or confidence ranges.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-15', question: 'What internal controls ensure energy data accuracy (e.g., meter calibration, receive-to-ledger reconciliations, segregation of duties)?', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-16', question: 'Has energy data been internally or externally assured? If yes, provide scope, level (limited/reasonable) and assurance statement reference.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-17', question: 'Describe training programmes and awareness campaigns on energy efficiency for operations, engineering and facilities teams. Provide completion rates.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-18', question: 'Are energy performance objectives included in KPIs / incentive schemes for relevant staff? Provide details.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-19', question: 'Describe procurement of energy: grid electricity, purchased heat/steam, fuels (diesel, gas, coal), and purchased renewable energy (RECs/GOs/PPA). Provide annual quantities and contractual types.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-20', question: 'Do you have on-site generation (solar, wind, CHP, biomass)? Provide capacity, annual generation and ownership.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-21', question: 'Describe renewable energy procurement strategy (PPAs, RECs, green tariffs) and any targets for renewable share.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-22', question: 'How is fleet fuel use and transport energy managed and measured (fuel cards, telematics, route optimisation)?', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-23', question: 'Are energy impacts considered in product design and service delivery (e.g., product energy efficiency, low-energy modes)?', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-24', question: 'List energy reduction projects during the reporting period (e.g., LED retrofit, compressed air leak reduction, process efficiency upgrades). For each, provide baseline, measured savings, CAPEX and payback.', type: 'text', answer: '' },
        { id: 'gri-302-mgmt-25', question: 'How are projects prioritized (NPV, payback, carbon reduction, operational priority)?', type: 'text', answer: '' }
    ],

    // Topic Disclosures selectors for GRI 300 standards
    'gri-301-disclosures': [
        {
            id: 'gri-301-disc-general',
            question: 'Select the specific GRI 301 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['301-1', '301-2', '301-3'],
            answer: ''
        }
    ],
    'gri-302-disclosures': [
        {
            id: 'gri-302-disc-general',
            question: 'Select the specific GRI 302 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['302-1', '302-2', '302-3', '302-4', '302-5'],
            answer: ''
        }
    ],
    'gri-303-disclosures': [
        {
            id: 'gri-303-disc-general',
            question: 'Select the specific GRI 303 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['303-1', '303-2', '303-3', '303-4', '303-5'],
            answer: ''
        }
    ],
    'gri-304-disclosures': [
        {
            id: 'gri-304-disc-general',
            question: 'Select the specific GRI 304 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['304-1', '304-2', '304-3', '304-4'],
            answer: ''
        }
    ],
    'gri-305-disclosures': [
        {
            id: 'gri-305-disc-general',
            question: 'Select the specific GRI 305 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['305-1', '305-2', '305-3', '305-4', '305-5', '305-6', '305-7'],
            answer: ''
        }
    ],
    'gri-306-disclosures': [
        {
            id: 'gri-306-disc-general',
            question: 'Select the specific GRI 306 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['306-1', '306-2', '306-3', '306-4', '306-5'],
            answer: ''
        }
    ],
    'gri-308-disclosures': [
        {
            id: 'gri-308-disc-general',
            question: 'Select the specific GRI 308 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['308-1', '308-2'],
            answer: ''
        }
    ],

    // Topic Disclosures selectors for GRI 400 standards
    'gri-401-disclosures': [
        {
            id: 'gri-401-disc-general',
            question: 'Select the specific GRI 401 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['401-1', '401-2', '401-3'],
            answer: ''
        }
    ],
    'gri-402-disclosures': [
        {
            id: 'gri-402-disc-general',
            question: 'Select the specific GRI 402 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['402-1'],
            answer: ''
        }
    ],
    'gri-403-disclosures': [
        {
            id: 'gri-403-disc-general',
            question: 'Select the specific GRI 403 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['403-1', '403-2', '403-3', '403-4', '403-5', '403-6', '403-7', '403-8', '403-9', '403-10'],
            answer: ''
        }
    ],
    'gri-404-disclosures': [
        {
            id: 'gri-404-disc-general',
            question: 'Select the specific GRI 404 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['404-1', '404-2', '404-3'],
            answer: ''
        }
    ],
    'gri-405-disclosures': [
        {
            id: 'gri-405-disc-general',
            question: 'Select the specific GRI 405 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['405-1', '405-2'],
            answer: ''
        }
    ],
    'gri-406-disclosures': [
        {
            id: 'gri-406-disc-general',
            question: 'Select the specific GRI 406 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['406-1'],
            answer: ''
        }
    ],

    // GRI 407-418 Disclosure Selectors
    'gri-407-disclosures': [
        {
            id: 'gri-407-disc-general',
            question: 'Select the specific GRI 407 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['407-1'],
            answer: ''
        }
    ],

    'gri-408-disclosures': [
        {
            id: 'gri-408-disc-general',
            question: 'Select the specific GRI 408 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['408-1'],
            answer: ''
        }
    ],

    'gri-409-disclosures': [
        {
            id: 'gri-409-disc-general',
            question: 'Select the specific GRI 409 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['409-1'],
            answer: ''
        }
    ],

    'gri-410-disclosures': [
        {
            id: 'gri-410-disc-general',
            question: 'Select the specific GRI 410 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['410-1'],
            answer: ''
        }
    ],

    'gri-411-disclosures': [
        {
            id: 'gri-411-disc-general',
            question: 'Select the specific GRI 411 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['411-1'],
            answer: ''
        }
    ],

    'gri-413-disclosures': [
        {
            id: 'gri-413-disc-general',
            question: 'Select the specific GRI 413 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['413-1', '413-2'],
            answer: ''
        }
    ],

    'gri-414-disclosures': [
        {
            id: 'gri-414-disc-general',
            question: 'Select the specific GRI 414 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['414-1', '414-2'],
            answer: ''
        }
    ],

    'gri-415-disclosures': [
        {
            id: 'gri-415-disc-general',
            question: 'Select the specific GRI 415 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['415-1'],
            answer: ''
        }
    ],

    'gri-416-disclosures': [
        {
            id: 'gri-416-disc-general',
            question: 'Select the specific GRI 416 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['416-1', '416-2'],
            answer: ''
        }
    ],

    'gri-417-disclosures': [
        {
            id: 'gri-417-disc-general',
            question: 'Select the specific GRI 417 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['417-1', '417-2', '417-3'],
            answer: ''
        }
    ],

    'gri-418-disclosures': [
        {
            id: 'gri-418-disc-general',
            question: 'Select the specific GRI 418 disclosure you want to complete:',
            type: 'disclosure-selector',
            disclosures: ['418-1'],
            answer: ''
        }
    ],

    'gri-302-1': [
        { id: 'gri-302-1-q1', question: 'Provide total annual energy consumption within the organization broken down by energy source (e.g., grid electricity, natural gas, diesel, gasoline, LPG, coal, fuel oil, biomass, other). Indicate units and conversion to GJ (if used).', type: 'text', answer: '' },
        { id: 'gri-302-1-q2', question: 'For each energy source indicate: whether it is direct (company-owned/operated combustion / Scope 1) or indirect purchased energy (Scope 2) / on-site generation used onsite / energy sold.', type: 'text', answer: '' },
        { id: 'gri-302-1-q3', question: 'Provide energy consumed that is sold to third parties (if any) separately.', type: 'text', answer: '' },
        { id: 'gri-302-1-q4', question: 'Provide quantity of renewable energy generated on-site and purchased (specify RECs/GOs or PPA volumes separately).', type: 'text', answer: '' },
        {
            id: 'gri-302-1-t5',
            question: 'Energy consumption breakdown:',
            type: 'table',
            tableHeaders: ['Sr. no', 'Energy source / carrier', 'Direct / Indirect / On-site Gen / Sold', 'Unit (kWh / litres / GJ)', 'Quantity (during reporting period)', 'Quantity (GJ)', 'Is the source renewable? (Yes/No)', 'Data source / evidence'],
            tableRows: [
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        { id: 'gri-302-1-q6', question: 'State the total energy consumption (sum) in reporting currency units and in GJ.', type: 'text', answer: '' },
        { id: 'gri-302-1-q7', question: 'Provide year-on-year change (%) and explanation for major drivers (production volume changes, new sites, divestments, fuel switching, weather).', type: 'text', answer: '' },
        { id: 'gri-302-1-q8', question: 'State whether location-based and market-based Scope 2 are reported; provide both values if available and describe method.', type: 'text', answer: '' },
        { id: 'gri-302-1-q9', question: 'Provide conversion factors used (source & year).', type: 'text', answer: '' }
    ],

    'gri-305-management': [
        { id: 'gri-305-mgmt-1', question: 'Does your organization have a formal policy, commitment, or target regarding emissions (GHG and other air emissions)?', type: 'text', answer: '' },
        { id: 'gri-305-mgmt-2', question: 'Please describe the policy or commitments in place.', type: 'text', answer: '' },
        { id: 'gri-305-mgmt-3', question: 'Who within your organization (e.g., Board, senior management, sustainability team) is responsible for managing emissions?', type: 'text', answer: '' },
        { id: 'gri-305-mgmt-4', question: 'How is accountability for emissions performance ensured?', type: 'text', answer: '' },
        { id: 'gri-305-mgmt-5', question: 'What actions, programs, or projects does your organization implement to reduce emissions (e.g., efficiency projects, renewable energy, supplier engagement)?', type: 'text', answer: '' },
        { id: 'gri-305-mgmt-6', question: 'Please provide examples with outcomes achieved.', type: 'text', answer: '' },
        { id: 'gri-305-mgmt-7', question: 'How do you monitor, measure, and evaluate the effectiveness of your emissions management approach?', type: 'text', answer: '' },
        { id: 'gri-305-mgmt-8', question: 'What KPIs or indicators do you track?', type: 'text', answer: '' }
    ],

    'gri-305-1': [
        {
            id: 'gri-305-1-t1',
            question: 'Scope 1 Emissions Data',
            type: 'table',
            tableHeaders: ['Year', 'Scope 1 GHG Emissions (metric tons CO2e)', 'Base Year Used', 'Methodology (e.g., GHG Protocol)', 'Consolidation Approach (equity share, financial control, operational control)', 'Gases Included (CO2, CH4, N2O, HFCs, PFCs, SF6, NF3)'],
            tableRows: [
                ['', '', '', '', '', '']
            ],
            answer: []
        },
        { id: 'gri-305-1-q2', question: 'Please specify the global warming potential (GWP) values used and the source (e.g., IPCC AR5).', type: 'text', answer: '' }
    ],

    'gri-403-9': [
        { id: 'gri-403-9-q0', question: 'Specify the rate methodology used for injury rates (denominator and unit).', type: 'table', tableHeaders: ['Rate Type', 'Denominator', 'Unit (e.g., per 1,000,000 hours)'], tableRows: [['Injury rates', '', '']], answer: [] },
        { id: 'gri-403-9-q1', question: 'Provide hours worked for employees and for other workers.', type: 'table', tableHeaders: ['Group', 'Hours Worked (Reporting Period)'], tableRows: [['Employees', ''],['Other workers (specify)', '']], answer: [] },
        { id: 'gri-403-9-q2', question: 'Report employees’ work-related injuries for the period.', type: 'table', tableHeaders: ['Metric (Employees)', 'Number', 'Notes'], tableRows: [['Fatalities as a result of work-related injury', '', ''],['High-consequence work-related injuries (excluding fatalities)', '', ''],['Recordable work-related injuries (total)', '', ''],['Of which: Lost-time injuries', '', ''],['Of which: Restricted work/job transfer', '', ''],['Of which: Medical treatment beyond first aid', '', ''],['Main types of injury (top 5)', '', ''],['Main locations/activities involved', '', '']], answer: [] },
        { id: 'gri-403-9-q3', question: 'Calculate employees’ injury rates.', type: 'table', tableHeaders: ['Rate (Employees)', 'Formula', 'Result'], tableRows: [['Fatality rate', 'Fatalities ÷ Hours × Denominator', ''],['High-consequence injury rate', 'High-consequence injuries ÷ Hours × Denominator', ''],['Recordable injury rate', 'Recordables ÷ Hours × Denominator', ''],['Lost-time injury rate', 'Lost-time injuries ÷ Hours × Denominator', '']], answer: [] },
        { id: 'gri-403-9-q4', question: 'Report other workers’ injuries (whose work and/or workplace you control) and rates.', type: 'table', tableHeaders: ['Metric (Other Workers)', 'Number', 'Notes'], tableRows: [['Fatalities as a result of work-related injury', '', ''],['High-consequence work-related injuries (excl. fatalities)', '', ''],['Recordable work-related injuries (total)', '', ''],['Of which: Lost-time injuries', '', ''],['Of which: Restricted work/job transfer', '', ''],['Of which: Medical treatment beyond first aid', '', '']], answer: [] },
        { id: 'gri-403-9-q5', question: 'Calculate other workers’ injury rates.', type: 'table', tableHeaders: ['Rate (Other Workers)', 'Formula', 'Result'], tableRows: [['Fatality rate', 'Fatalities ÷ Hours × Denominator', ''],['High-consequence injury rate', 'High-consequence injuries ÷ Hours × Denominator', ''],['Recordable injury rate', 'Recordables ÷ Hours × Denominator', ''],['Lost-time injury rate', 'Lost-time injuries ÷ Hours × Denominator', '']], answer: [] },
        { id: 'gri-403-9-q6', question: 'Provide breakdowns (if available) by gender and region for employees and other workers.', type: 'table', tableHeaders: ['Group', 'Gender: Women', 'Men', 'Non-binary/Other', 'Undisclosed', 'Region A', 'Region B', 'Region C', 'Notes'], tableRows: [['Employees – recordables (#)', '', '', '', '', '', '', '', ''],['Other workers – recordables (#)', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-403-9-q7', question: 'Describe significant hazards leading to injuries and actions taken (engineering/administrative controls, PPE, training, technology).', type: 'text', answer: '' }
    ],

    // GRI 304 Questions (Biodiversity)
    'gri-304-management': [
        { id: 'gri-304-mgmt-1', question: 'Do you have a formal Biodiversity / Ecosystem Management / Environmental policy that explicitly addresses biodiversity impacts? Provide title, approval body, date, and version.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-2', question: 'Does the policy commit to avoiding or mitigating impacts on protected areas, key biodiversity areas (KBAs), and critical habitats? Cite the exact wording.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-3', question: 'Are there specific goals or targets for biodiversity conservation at corporate or site level (e.g., restoration, species protection, invasive species management)? Provide baseline, targets, and target years.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-4', question: 'Does your organisation follow any external biodiversity frameworks or voluntary initiatives (e.g., Business and Biodiversity Pledge, IUCN, UN CBD)? Provide membership or engagement details.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-5', question: 'Which governance body oversees biodiversity strategy and performance (Board / Sustainability Committee / Risk Committee)? Provide TOR or minutes references.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-6', question: 'Who has executive accountability for biodiversity management and who are site-level biodiversity officers?', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-7', question: 'Describe how biodiversity performance is reported to senior management and the Board (report format, KPIs, cadence).', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-8', question: 'Describe the process used to identify and assess biodiversity-related impacts and risks at site level (scope, tools, frequency). Include protected areas, threatened species, and sensitive ecosystems.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-9', question: 'Which sites or operations are material for biodiversity due to their location in or near protected areas, critical habitats, or high-biodiversity regions? Provide rationale.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-10', question: 'How is local context (ecosystem type, species at risk, seasonal variations, ecosystem services) incorporated into risk assessments?', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-11', question: 'What operational controls exist to avoid, minimize, or mitigate biodiversity impacts (e.g., habitat restoration, buffer zones, invasive species management, species monitoring)?', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-12', question: 'How are biodiversity action plans developed and implemented at site level? Provide examples of restoration or mitigation projects.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-13', question: 'Describe how the supply chain or contractors are required to respect biodiversity management (e.g., due diligence, contract clauses, training).', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-14', question: 'Which biodiversity indicators are monitored regularly (e.g., species counts, habitat condition, invasive species presence, water/soil quality relevant to biodiversity)?', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-15', question: 'How are monitoring results recorded, validated, and used to adjust management actions?', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-16', question: 'Are biodiversity data and management practices subject to internal audit or external verification? Provide scope and frequency.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-17', question: 'How does the organisation engage local communities, NGOs, regulators, and other stakeholders on biodiversity issues? Provide examples and outcomes.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-18', question: 'Describe participation in collective biodiversity initiatives or partnerships (e.g., habitat restoration projects, species protection programs).', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-19', question: 'What KPIs and targets does the organisation use for biodiversity (e.g., area restored, species monitored, reduction of invasive species)? Provide baseline and latest values.', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-20', question: 'How are biodiversity targets integrated into operational plans and incentive structures?', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-21', question: 'Describe the incident response plan for biodiversity impacts (e.g., accidental habitat destruction, spill affecting ecosystems).', type: 'text', answer: '' },
        { id: 'gri-304-mgmt-22', question: 'How are lessons from incidents, audits, and stakeholder feedback incorporated into biodiversity management improvements?', type: 'text', answer: '' }
    ],

    'gri-304-1': [
        { id: 'gri-304-1-a', question: 'Provide total area of sites in protected or high-biodiversity areas.', type: 'text', answer: '' },
        { id: 'gri-304-1-b', question: 'Describe potential or actual impacts on habitats and species.', type: 'text', answer: '' },
        { id: 'gri-304-1-c', question: 'How are mitigation measures monitored and reported?', type: 'text', answer: '' },
        {
            id: 'gri-304-1-t1',
            question: 'Sites in protected/high-biodiversity areas',
            type: 'table',
            tableHeaders: ['Sr.no.', 'Site / Asset', 'Country / Region', 'Protected area / high biodiversity area (HBA)', 'Type (Protected / HBA)', 'Area size (ha)', 'Impact description', 'Mitigation measures / status', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-304-2': [
        { id: 'gri-304-2-a', question: 'Summarize significant impacts at site level.', type: 'text', answer: '' },
        { id: 'gri-304-2-b', question: 'Provide measures taken to reduce or remediate impacts.', type: 'text', answer: '' },
        {
            id: 'gri-304-2-t1',
            question: 'Significant biodiversity impacts by site',
            type: 'table',
            tableHeaders: ['Sr.no.', 'Site / Asset', 'Activity / Product / Service', 'Habitat type affected', 'Species affected (if known)', 'Impact type (direct/indirect)', 'Severity / magnitude', 'Mitigation / restoration actions', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-304-3': [
        { id: 'gri-304-3-a', question: 'Provide total area of habitats protected or restored.', type: 'text', answer: '' },
        { id: 'gri-304-3-b', question: 'How is effectiveness of restoration measured?', type: 'text', answer: '' },
        {
            id: 'gri-304-3-t1',
            question: 'Habitats protected or restored',
            type: 'table',
            tableHeaders: ['Sr.no.', 'Site / Asset', 'Location', 'Area restored/protected (ha)', 'Type of intervention (rehabilitation, restoration, protection)', 'Start / end date', 'Monitoring indicators', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-304-4': [
        { id: 'gri-304-4-a', question: 'List species affected by operations with IUCN or national conservation status.', type: 'text', answer: '' },
        { id: 'gri-304-4-b', question: 'How are impacts mitigated or monitored for these species?', type: 'text', answer: '' },
        {
            id: 'gri-304-4-t1',
            question: 'Species of concern in operational areas',
            type: 'table',
            tableHeaders: ['Sr.no.', 'Site / Asset', 'Country / Catchment', 'Species name', 'Status (IUCN / national)', 'Habitat affected', 'Impact type', 'Mitigation / monitoring actions', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 306 Questions (Waste 2020)
    'gri-306-management': [
        { id: 'gri-306-mgmt-1', question: 'Why is Waste material to your organization?', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-2', question: 'Where do the most significant waste-related impacts occur?', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-3', question: 'List relevant policy documents, standards and commitments.', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-4', question: 'Who is accountable and who is responsible for waste performance?', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-5', question: 'Describe grievance/incident processes specific to waste events.', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-6', question: 'Describe risk identification and mitigation for waste.', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-7', question: 'How are contractors and waste service providers pre-qualified/monitored?', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-8', question: 'List current targets (baseline, target year, scope).', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-9', question: 'Describe major programs and investments (CAPEX/OPEX).', type: 'text', answer: '' },
        { id: 'gri-306-mgmt-10', question: 'How do you monitor progress?', type: 'text', answer: '' }
    ],

    'gri-306-1': [
        { id: 'gri-306-1-a', question: 'Describe significant direct and indirect waste-related impacts.', type: 'text', answer: '' },
        {
            id: 'gri-306-1-t1',
            question: 'Significant waste-related impacts register',
            type: 'table',
            tableHeaders: ['Impact ID', 'Location', 'Impact description', 'Drivers', 'Stakeholders affected', 'Severity', 'Reversibility', 'Mitigation'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        }
    ],

    'gri-306-2': [
        { id: 'gri-306-2-a', question: 'Describe policies, procedures, and controls for managing significant waste-related impacts', type: 'text', answer: '' },
        {
            id: 'gri-306-2-t1',
            question: 'Waste impact management approaches',
            type: 'table',
            tableHeaders: ['Control / Procedure', 'Applied at (site/group)', 'KPI(s) used', 'Frequency of review', 'Effectiveness / Notes'],
            tableRows: [['', '', '', '', '']],
            answer: []
        }
    ],

    'gri-306-3': [
        {
            id: 'gri-306-3-t1',
            question: 'Waste generated by type and disposal / recovery method',
            type: 'table',
            tableHeaders: ['Waste stream/type', 'Hazardous (Y/N)', 'Source', 'Total generated (t)', 'Reused (t)', 'Recycled (t)', 'Composted (t)', 'Energy recovery (t)', 'Returned to supplier (t)', 'Phys-chem treatment (t)', 'Incineration (no ER) (t)', 'Incineration w/ ER (t)', 'Secure landfill (t)', 'Other disposal (t)', '% diverted'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        }
    ],

    'gri-306-4': [
        {
            id: 'gri-306-4-t1',
            question: 'Waste diverted from disposal',
            type: 'table',
            tableHeaders: ['Year', 'Total waste diverted (t)', 'Reused (t)', 'Recycled (t)', 'Composted (t)', 'Energy recovery (t)', 'Returned to supplier (t)', 'Other diversion (t)'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        }
    ],

    'gri-306-5': [
        {
            id: 'gri-306-5-t1',
            question: 'Waste directed to disposal',
            type: 'table',
            tableHeaders: ['Year', 'Total to disposal (t)', 'Secure landfill (t)', 'Non-secure landfill (t)', 'Incineration no ER (t)', 'Other disposal (t)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        }
    ],

    // GRI 306 (2016) – Effluents and Waste
    'gri-306-old-1': [
        {
            id: 'gri-306-old-1-t1',
            question: 'Waste by type and disposal method',
            type: 'table',
            tableHeaders: ['Waste type / stream', 'Source (facility/business unit)', 'Total generated (t)', 'Reused (t)', 'Recycled (t)', 'Composting (t)', 'Energy recovery (t)', 'Returned to supplier (t)', 'Physico-chemical treatment (t)', 'Incineration without energy recovery (t)', 'Incineration with energy recovery (t)', 'Secure landfill (t)', 'Landfill (other) (t)', 'Other disposal (describe) (t)', '% diverted from disposal (calculated)'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-306-old-1-t2',
            question: 'Business unit/site waste summary',
            type: 'table',
            tableHeaders: ['Business unit / Site', 'Total waste generated (t)', 'Total hazardous waste (t)', 'Total non-hazardous waste (t)', '% diverted from disposal', 'Notes (major streams, changes vs prior year)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        }
    ],
    'gri-306-old-2': [
        {
            id: 'gri-306-old-2-t1',
            question: 'Hazardous vs non-hazardous waste (organization-wide)',
            type: 'table',
            tableHeaders: ['Category', 'Classification system used (national code or internal)', 'Total generated (t)', 'Disposal / treatment breakdown (list main methods & t)', 'Notes (e.g., whether wastes are subject to Basel/Transboundary rules)'],
            tableRows: [['Hazardous waste (total)', '', '', '', ''], ['Non-hazardous waste (total)', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-306-old-2-t2',
            question: 'Major hazardous waste streams',
            type: 'table',
            tableHeaders: ['Hazardous waste stream (name & code)', 'Source (site / process)', 'Total generated (t)', 'Primary disposal/treatment (t)', 'Physical / chemical properties (brief)', 'Regulatory classification & waste code'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        }
    ],
    'gri-306-old-3': [
        {
            id: 'gri-306-old-3-t1',
            question: 'Significant spills register',
            type: 'table',
            tableHeaders: ['Spill ID', 'Date', 'Facility / Location', 'Substance(s) spilled', 'Volume released (L or t)', 'Media affected (soil / surface water / groundwater / air)', 'Cause (brief)', 'Immediate response actions', 'Remediation undertaken (status & dates)', 'Environmental / social impacts observed', 'Fines / penalties / enforcement actions (Y/N; describe)', 'Lessons learned / changes implemented'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        }
    ],
    'gri-306-old-4': [
        {
            id: 'gri-306-old-4-t1',
            question: 'Transport of hazardous waste',
            type: 'table',
            tableHeaders: ['Waste stream', 'Quantity transported (t)', 'Origin (facility / country)', 'Destination (facility / country)', 'Transport method (road/rail/sea/air)', 'Transporter / carrier (name)', 'Permits & authorizations (IDs)', 'Confirmation of final disposal (certificate / manifest Y/N)', 'Compliance incidents (Y/N; describe)'],
            tableRows: [['', '', '', '', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-306-old-4-q2', question: 'Describe how you ensure the legal, safe, and traceable movement of hazardous wastes (manifest system, chain of custody, contractor vetting).', type: 'text', answer: '' },
        { id: 'gri-306-old-4-q3', question: 'Describe any incidents during transport (loss, leakage, illegal export) and corrective actions.', type: 'text', answer: '' }
    ],
    'gri-306-old-5': [
        {
            id: 'gri-306-old-5-t1',
            question: 'Waste diverted and waste to disposal (organization-wide)',
            type: 'table',
            tableHeaders: ['Year', 'Total waste generated (t)', 'Total diverted from disposal (t)', 'Reused (t)', 'Recycled (t)', 'Composted (t)', 'Energy recovery (t)', 'Returned to supplier (t)', 'Total sent to disposal (t)', 'Secure landfill (t)', 'Landfill other (t)', 'Incineration w/o energy recovery (t)', 'Other (t)', 'Diversion rate (%)'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-306-old-5-t2',
            question: 'Facility-level diversion & disposal (recommended for hotspots)',
            type: 'table',
            tableHeaders: ['Facility', 'Total waste (t)', 'Diverted (t)', 'Diversion rate (%)', 'Main diversion methods', 'Main disposal routes', 'Notes / planned projects to improve diversion'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-306-old-5-q2', question: 'Explain material changes in diversion rates vs prior period (market factors, operational changes, new contracts).', type: 'text', answer: '' },
        { id: 'gri-306-old-5-q3', question: 'List major initiatives that increased diversion (contracts with recyclers, on-site sorting, product take-back, process changes).', type: 'text', answer: '' },
        { id: 'gri-306-old-5-q4', question: 'For materials sent to energy recovery, describe how energy recovery is measured and whether heat/electricity is used on-site or supplied to grid.', type: 'text', answer: '' }
    ],

    // GRI 308 Questions (Supplier Environmental Assessment)
    'gri-308-management': [
        { id: 'gri-308-mgmt-1', question: 'Why is Supplier Environmental Assessment material to your organization?', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-2', question: 'Which parts of the value chain are most relevant? List regions/operations with highest risk.', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-3', question: 'List policies, codes or commitments that govern supplier environmental assessment.', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-4', question: 'Are supplier environmental criteria incorporated into contracts or Supplier Code of Conduct? (Yes/No)', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-5', question: 'Who has governance/oversight?', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-6', question: 'Which functions run supplier assessments? State resources allocated (FTEs, budget, consultants).', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-7', question: 'Describe supplier due diligence process for environmental issues.', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-8', question: 'Define what counts as a \u2018new supplier\u2019 for 308-1.', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-9', question: 'Explain criteria for \u2018significant actual or potential negative environmental impacts\u2019.', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-10', question: 'Describe remediation/escalation paths for impacts identified.', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-11', question: 'How do you verify remediation?', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-12', question: 'List KPIs tracked for supplier environmental assessment.', type: 'text', answer: '' },
        { id: 'gri-308-mgmt-13', question: 'Describe internal review and assurance process for supplier assessment data.', type: 'text', answer: '' }
    ],

    // GRI 306 (2016) – Effluents and Waste: Topic management disclosures
    'gri-306-old-management': [
        { id: 'gri-306-old-mgmt-1', question: 'Describe your actual and potential impacts related to effluents and waste.', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-2', question: 'Specify where these impacts occur (own operations, supply chain, downstream use).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-3', question: 'Indicate whether your organization is directly involved or contributes through business relationships.', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-4', question: 'List relevant policies/standards (e.g., wastewater discharge policy, zero-waste-to-landfill goal).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-5', question: 'State your commitments (e.g., regulatory compliance, voluntary standards, circular economy).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-6', question: 'Outline governance structure and responsibilities (who oversees effluents/waste).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-7', question: 'Explain processes for identifying, assessing, and managing effluent and waste-related risks (e.g., risk of spills, hazardous waste handling).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-8', question: 'Describe methods used to ensure regulatory compliance (e.g., permits, monitoring, audits).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-9', question: 'How are affected stakeholders engaged (e.g., communities near discharge points, regulators)?', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-10', question: 'List programs and actions (waste reduction, treatment upgrades, recycling initiatives).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-11', question: 'State targets (baseline year, target year, progress).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-12', question: 'Describe resources allocated (CAPEX, OPEX, partnerships).', type: 'text', answer: '' },
        { id: 'gri-306-old-mgmt-13', question: 'Explain monitoring and evaluation processes (KPIs, frequency, external verification).', type: 'text', answer: '' }
    ],

    'gri-308-1': [
        { id: 'gri-308-1-q1', question: 'Provide numerator, denominator, and method for calculation.', type: 'text', answer: '' },
        {
            id: 'gri-308-1-t1',
            question: 'Table B1-A — New Suppliers Screening Register',
            type: 'table',
            tableHeaders: ['Supplier name', 'Supplier ID/Tax ref', 'Category (goods/services)', 'Country', 'Contract start date', 'New supplier? (Y/N)', 'Environmental screening performed? (Y/N)', 'Screening method', 'Screening date', 'Screening outcome', 'Follow-up required? (Y/N)', 'Evidence (link/file ref)'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-308-1-t2',
            question: 'Table B1-B — Screening Coverage Summary',
            type: 'table',
            tableHeaders: ['Reporting period', 'Total new suppliers contracted', 'New suppliers screened', '% new suppliers screened', 'Total new supplier spend', 'Spend with new suppliers screened', '% spend screened'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        }
    ],
    'gri-308-2': [
        {
            id: 'gri-308-2-t1',
            question: 'Supplier Assessment Summary',
            type: 'table',
            tableHeaders: ['Supplier name', 'Category', 'Country', 'Assessment type', 'Assessment date', 'Areas assessed', 'Assessment score/result', 'Significant impact identified? (Y/N)', 'Impact type(s)', 'Action taken', 'CAP due date', 'Status', 'Verification evidence'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-308-2-t2',
            question: 'Suppliers with Significant Impacts',
            type: 'table',
            tableHeaders: ['Supplier', 'Impact description', 'Caused/Contributed/Linked', 'Severity', 'Immediate action taken', 'Remediation/CAP summary', 'Timeline/Completion date', 'Residual impact & metrics', 'Outcome/Current status'],
            tableRows: [['', '', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-308-2-t3',
            question: 'Coverage & Methodology',
            type: 'table',
            tableHeaders: ['Universe (total suppliers)', '# suppliers assessed', 'Assessment coverage (%)', 'Assessment methods used', 'Sampling approach', 'Rationale for prioritization'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        }
    ],

    // Additional Environmental Standards
    'gri-301-management': [
        { id: 'gri-301-mgmt-1', question: 'Does the organization have a policy on sustainable material sourcing and usage?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-2', question: 'Are there specific commitments to reduce the use of virgin/raw materials?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-3', question: 'Does the organization have goals or targets for increasing recycled or renewable material content?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-4', question: 'Who is responsible for managing material use and circularity at the organizational level?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-5', question: 'How is accountability for material management integrated into corporate governance?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-6', question: 'Does the board or senior management oversee material use, recycling, and circular economy practices?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-7', question: 'How does the organization identify material-related risks and opportunities (e.g., supply scarcity, cost, environmental impact)?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-8', question: 'What assessment tools or frameworks are used to evaluate the environmental impact of material use?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-9', question: 'How are stakeholders consulted regarding materials sourcing and usage?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-10', question: 'What programs or initiatives are in place to reduce material consumption and improve material efficiency?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-11', question: 'How does the organization monitor progress toward reducing virgin material use?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-12', question: 'How is performance on materials (use, reuse, recycling) tracked and reported internally?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-13', question: 'How does the organization engage suppliers to encourage use of recycled or renewable materials?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-14', question: 'Are sustainability criteria included in procurement policies related to materials?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-15', question: 'What percentage of suppliers are assessed on their material sourcing practices?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-16', question: 'What innovations or R&D initiatives are being pursued to substitute materials with more sustainable alternatives?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-17', question: 'How does the organization promote product design that reduces raw material usage?', type: 'text', answer: '' },
        { id: 'gri-301-mgmt-18', question: 'What actions are taken to increase material recovery, reuse, and recycling at the end-of-life stage?', type: 'text', answer: '' }
    ],

    'gri-301-1': [
        { id: 'gri-301-1-q1', question: 'What is the total weight or volume of materials used to produce and package the organization\'s products and services during the reporting period?', type: 'text', answer: '' },
        { 
            id: 'gri-301-1-t2', 
            question: 'Provide a breakdown by material category.', 
            type: 'table', 
            tableHeaders: ['Material / component', 'Category (Renewable / Non-renewable)', 'Use (Production / Packaging / Both)', 'Total quantity (unit — e.g., t / kg / m³)', '% of total materials used', 'Sources (own production / purchased)', 'Notes / assumptions', 'Evidence attached'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-301-1-q3', question: 'What measurement methodologies are used to calculate these figures?', type: 'text', answer: '' },
        { id: 'gri-301-1-q4', question: 'How are data sources verified (internally or externally)?', type: 'text', answer: '' }
    ],

    'gri-301-2': [
        { id: 'gri-301-2-q1', question: 'What percentage of materials used during the reporting period are recycled input materials?', type: 'text', answer: '' },
        { 
            id: 'gri-301-2-t2', 
            question: 'Provide a breakdown of recycled input materials.', 
            type: 'table', 
            tableHeaders: ['Material / component', 'Total recycled input used (unit)', 'Total input material used (unit)', '% recycled input (calculated)', 'Source / supplier declaration', 'Method / estimation notes', 'Evidence attached'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-301-2-q3', question: 'How does the organization track and monitor recycled input content in production?', type: 'text', answer: '' },
        { id: 'gri-301-2-q4', question: 'What policies or initiatives support the increase of recycled input use?', type: 'text', answer: '' },
        { id: 'gri-301-2-q5', question: 'What challenges are faced in sourcing recycled input materials?', type: 'text', answer: '' }
    ],

    'gri-301-3': [
        { id: 'gri-301-3-q1', question: 'What percentage and/or weight of products sold were reclaimed at the end of their useful life?', type: 'text', answer: '' },
        { id: 'gri-301-3-q2', question: 'What percentage and/or weight of packaging materials sold were reclaimed?', type: 'text', answer: '' },
        { 
            id: 'gri-301-3-t3', 
            question: 'Reclaimed products/packaging table', 
            type: 'table', 
            tableHeaders: ['Product or packaging type', 'Weight reclaimed (unit)', '% of units sold reclaimed', 'Recovery route (reused / recycled / energy recovery / landfill)', 'Reuse rate / Recycle rate (%)', 'Channels (take-back / retailers / third parties)', 'Evidence attached'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-301-3-q3', question: 'Provide details of systems or processes used to facilitate product and packaging reclamation (e.g., take-back schemes, reverse logistics).', type: 'text', answer: '' },
        { id: 'gri-301-3-q4', question: 'How are reclaimed products and packaging materials managed (reuse, recycling, disposal)?', type: 'text', answer: '' },
        { id: 'gri-301-3-q5', question: 'What percentage of reclaimed products and packaging materials were: a. Reused b. Recycled c. Safely disposed', type: 'text', answer: '' },
        { id: 'gri-301-3-q6', question: 'What initiatives are in place to increase product and packaging reclamation rates in the future?', type: 'text', answer: '' }
    ],

    // GRI 101 Biodiversity 2024 Questions - Topic Management Disclosures (includes 101-1, 101-2, 101-3)
    'gri-101-bio-management': [
        // Original management questions
        { id: 'gri-101-mgmt-1', question: 'Do you have a formal Biodiversity Strategy/Policy or a policy that explicitly covers biodiversity impacts and dependencies? Provide title, approval body, approval date and version.', type: 'text', answer: '' },
        { id: 'gri-101-mgmt-2', question: 'Does the organisation have biodiversity targets and commitments? If yes, provide details of the targets, baseline year, target year, and progress achieved.', type: 'text', answer: '' },
        { id: 'gri-101-mgmt-3', question: 'Which biodiversity impacts, risks, dependencies, and opportunities has the organisation identified as material? Provide examples and reasoning for materiality assessment.', type: 'text', answer: '' },
        { id: 'gri-101-mgmt-4', question: 'How does the organisation engage with stakeholders on biodiversity impacts and dependencies? Describe stakeholder engagement processes and outcomes.', type: 'text', answer: '' },
        { id: 'gri-101-mgmt-5', question: 'What actions is the organisation taking to manage biodiversity impacts and dependencies? Describe specific conservation, restoration, and mitigation programs.', type: 'text', answer: '' },
        { id: 'gri-101-mgmt-6', question: 'How does the organisation track the effectiveness of actions taken to manage biodiversity impacts? Describe monitoring, evaluation mechanisms, and progress tracking systems.', type: 'text', answer: '' },
        { id: 'gri-101-mgmt-7', question: 'How does the organisation ensure data quality for biodiversity reporting? Describe quality assurance and quality control (QA/QC) procedures, verification processes, and data management systems.', type: 'text', answer: '' },
        { id: 'gri-101-mgmt-8', question: 'Describe any specific or additional contextual information necessary to understand how the organisation manages biodiversity impacts and dependencies.', type: 'text', answer: '' },

        // GRI 101-1: Management approach to biodiversity
        { id: 'gri-101-1-a', question: 'GRI 101-1a: Describe your overarching biodiversity policy/commitment (scope, objectives, coverage of own operations, supply chain, and other business relationships).', type: 'text', answer: '' },
        { id: 'gri-101-1-b', question: 'GRI 101-1b: Explain how you apply the mitigation hierarchy (avoid → minimize → rehabilitate/restore → offset) across activities and relationships.', type: 'text', answer: '' },
        { id: 'gri-101-1-c', question: 'GRI 101-1c: State any commitments (e.g., no net loss/net gain/positive impact) and whether they apply to current operations, new projects, and suppliers.', type: 'text', answer: '' },
        { id: 'gri-101-1-d', question: 'GRI 101-1d: Describe governance (board/management oversight, roles and responsibilities). Summarize your due-diligence process for identifying, assessing, and managing biodiversity impacts and dependencies (frequency, tools, criteria, thresholds).', type: 'text', answer: '' },
        { id: 'gri-101-1-e', question: 'GRI 101-1e: Describe stakeholder engagement, including participation of Indigenous Peoples and local communities and how Free, Prior and Informed Consent (FPIC) is respected where applicable.', type: 'text', answer: '' },
        { id: 'gri-101-1-f', question: 'GRI 101-1f: Provide information on grievance and remedy mechanisms related to biodiversity. List training/capacity building provided on biodiversity (audience, frequency).', type: 'text', answer: '' },
        { id: 'gri-101-1-g', question: 'GRI 101-1g: Summarize resources and budget dedicated to biodiversity management.', type: 'text', answer: '' },
        {
            id: 'gri-101-1-t1',
            question: 'GRI 101-1: Policy/Process Register',
            type: 'table',
            tableHeaders: ['Policy/Process element', 'In place? (Y/N)', 'Scope (Ops/Supply chain/Other)', 'Brief details (doc name or URL)', 'Responsible role/team', 'Evidence attached (Y/N)'],
            tableRows: [
                ['Biodiversity policy/commitment', '', '', '', '', ''],
                ['Mitigation hierarchy procedure', '', '', '', '', ''],
                ['No net loss/net gain commitment', '', '', '', '', ''],
                ['Due-diligence method (screening/ESIA, etc.)', '', '', '', '', ''],
                ['FPIC/Indigenous engagement procedure', '', '', '', '', ''],
                ['Grievance mechanism', '', '', '', '', ''],
                ['Training program on biodiversity', '', '', '', '', '']
            ],
            answer: []
        },

        // GRI 101-2: Action plans, targets and monitoring
        { id: 'gri-101-2-a', question: 'GRI 101-2a: List your time-bound targets related to biodiversity (by topic/driver/location). Provide your action plan(s) to achieve targets (projects, timelines, owners). Explain monitoring & evaluation (KPIs, frequency, methods, third-party verification).', type: 'text', answer: '' },
        { id: 'gri-101-2-b', question: 'GRI 101-2b: Describe how performance is integrated into incentives/decision-making (e.g., investment stage-gates, supplier onboarding).', type: 'text', answer: '' },
        {
            id: 'gri-101-2-t1',
            question: 'GRI 101-2: Targets & Action Plan Register',
            type: 'table',
            tableHeaders: ['Target ID', 'Target description', 'Baseline (year/value)', 'KPI/metric', 'Locations in scope (link to B2 code)', 'Actions to achieve', 'Owner', 'Deadline', 'Status (% complete)', 'Verification (internal/3rd party)'],
            tableRows: [['', '', '', '', '', '', '', '', '', '']],
            answer: []
        },

        // GRI 101-3: Access and Benefit-Sharing (ABS)
        { id: 'gri-101-3-a', question: 'GRI 101-3a: Do you access genetic resources and/or use traditional knowledge associated with genetic resources? If yes, describe.', type: 'text', answer: '' },
        { id: 'gri-101-3-b', question: 'GRI 101-3b: List permits, prior informed consent, and mutually agreed terms under applicable ABS frameworks (e.g., Nagoya Protocol or domestic laws).', type: 'text', answer: '' },
        { id: 'gri-101-3-c', question: 'GRI 101-3c: Describe benefit-sharing arrangements (monetary/non-monetary) and monitoring of compliance.', type: 'text', answer: '' },
        {
            id: 'gri-101-3-t1',
            question: 'GRI 101-3: ABS Register',
            type: 'table',
            tableHeaders: ['Use case / product line', 'Type (genetic resource / TK)', 'Provider country/community', 'Permit/PIC/MAT refs', 'Benefit-sharing terms', 'ABS CH / certificate refs', 'Compliance monitoring & results'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        }
    ],



    'gri-101-4': [
        { id: 'gri-101-4-a', question: 'Identify activities/business relationships/value-chain stages with the most significant actual and potential impacts and key dependencies on biodiversity.', type: 'text', answer: '' },
        { id: 'gri-101-4-b', question: 'State how significance was determined (criteria, thresholds, tools, stakeholder input).', type: 'text', answer: '' },
        { id: 'gri-101-4-c', question: 'Link each interaction to mitigation measures/targets (A2) and locations (B2).', type: 'text', answer: '' },
        { id: 'gri-101-4-t1', question: 'Significant interactions register', type: 'table', tableHeaders: ['Ref', 'Activity / relationship', 'Value-chain stage', 'Impact (actual/potential; negative/positive)', 'Dependency (ecosystem service)', 'Significance (H/M/L) & criteria', 'Linked location (B2 code)', 'Linked target (A2 ID)'], tableRows: [['', '', '', '', '', '', '', '']], answer: [] }
    ],

    'gri-101-5': [
        { id: 'gri-101-5-a', question: 'Provide a location-level register for sites/areas where significant impacts occur (or may occur).', type: 'text', answer: '' },
        { id: 'gri-101-5-t1', question: 'Location Register', type: 'table', tableHeaders: ['Location code', 'Site/area name', 'Coordinates (lat/long)', 'Country/region & biome/ecosystem type', 'In/adjacent to protected area/KBA?', 'Sensitive features (e.g., threatened species, critical habitat)', 'Impact type & driver (link to B3)', 'Impact status (actual/potential)', 'Magnitude/extent', 'Reversibility', 'Time horizon', 'Monitoring in place (Y/N)'], tableRows: [['', '', '', '', '', '', '', '', '', '', '', '']], answer: [] }
    ],

    'gri-101-6': [
        { id: 'gri-101-6-a', question: 'For each relevant driver of biodiversity loss (land/sea use change; direct exploitation; invasive species; pollution; climate change), explain your contributions/links, scale (e.g., ha, m³, tonnes), and responses using the mitigation hierarchy.', type: 'text', answer: '' },
        { id: 'gri-101-6-b', question: 'Include restoration/offsets, conservation partnerships, and outcomes achieved to date.', type: 'text', answer: '' },
        { id: 'gri-101-6-t1', question: 'Drivers and responses', type: 'table', tableHeaders: ['Driver category', 'How our activities/relationships contribute', 'Scale indicator (unit)', 'Avoid measures', 'Minimize measures', 'Restore/rehabilitate', 'Offset/compensate', 'Outcome to date', 'Evidence (study/permit/map)'], tableRows: [['', '', '', '', '', '', '', '', '']], answer: [] }
    ],

    'gri-101-7': [
        { id: 'gri-101-7-a', question: 'Report changes in the state of species/habitats/ecosystems linked to your significant impacts (B1/B2), with baseline, trend, and methods.', type: 'text', answer: '' },
        { id: 'gri-101-7-b', question: 'Indicate uncertainty/confidence and whether monitoring is conducted by you or third parties.', type: 'text', answer: '' },
        { id: 'gri-101-7-t1', question: 'Biodiversity state indicators', type: 'table', tableHeaders: ['Indicator (species/habitat/ecosystem)', 'Metric & unit (e.g., habitat extent ha; species abundance)', 'Baseline (year/value)', 'Latest value (year)', 'Trend vs baseline', 'Methodology/source', 'Confidence (H/M/L)', 'Linked location (B2)'], tableRows: [['', '', '', '', '', '', '', '']], answer: [] }
    ],

    'gri-101-8': [
        { id: 'gri-101-8-a', question: 'Identify ecosystem services you significantly affect (positively/negatively) and those you depend on, by location and beneficiaries.', type: 'text', answer: '' },
        { id: 'gri-101-8-b', question: 'Describe actions to maintain/restore services and manage dependencies/risks.', type: 'text', answer: '' },
        { id: 'gri-101-8-t1', question: 'Ecosystem services register', type: 'table', tableHeaders: ['Service category (provisioning/regulating/cultural/supporting)', 'Service name', 'Location (B2 code)', 'We affect? (Y/N)', 'Direction of change', 'We depend on it? (Y/N)', 'Main beneficiaries', 'Actions to manage/restore', 'Residual risk'], tableRows: [['', '', '', '', '', '', '', '', '']], answer: [] }
    ],

    'gri-302-2': [
        { id: 'gri-302-2-q1', question: 'Which categories of outside energy consumption do you collect (e.g., contract manufacturing, downstream distribution, franchised operations, customer use of sold products)? Provide list and rationale.', type: 'text', answer: '' },
        { id: 'gri-302-2-q2', question: 'For each category provide the energy consumption (unit & value) and the method of data collection (supplier declaration, modelled estimate, sample measurement).', type: 'text', answer: '' },
        { id: 'gri-302-2-q3', question: 'State major assumptions and confidence level (e.g., % of suppliers responding; estimation approach).', type: 'text', answer: '' },
        {
            id: 'gri-302-2-t4',
            question: 'Energy consumption outside organization:',
            type: 'table',
            tableHeaders: ['Sr.no', 'Category (e.g., contract manufacturers / customer use)', 'Boundary (which entities/regions)', 'Unit', 'Energy quantity (reporting period)', 'Data source / method', 'Confidence / notes'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-302-3': [
        { id: 'gri-302-3-q1', question: 'Which energy intensity metrics does the organisation report (examples: kWh / unit produced; GJ / tonne product; kWh / revenue; GJ / FTE)? State chosen numerator and denominator and rationale.', type: 'text', answer: '' },
        { id: 'gri-302-3-q2', question: 'Provide baseline year, baseline intensity value, current reporting period intensity and % change.', type: 'text', answer: '' },
        { id: 'gri-302-3-q3', question: 'Are intensity values normalised for weather, production mix or other factors? If yes, state method.', type: 'text', answer: '' },
        {
            id: 'gri-302-3-t4',
            question: 'Energy intensity data:',
            type: 'table',
            tableHeaders: ['Metric code', 'Intensity metric (numerator/denominator)', 'Baseline year', 'Baseline value', 'Reporting period value', '% change', 'Normalisation applied? (Yes/No)', 'Notes / method'],
            tableRows: [
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-302-4': [
        { id: 'gri-302-4-q1', question: 'Provide the absolute energy reductions achieved in the reporting period (in GJ) and the relative change (%) compared to baseline. Explain what portion of the change is due to efficiency measures vs. structural factors (production, acquisitions/divestments).', type: 'text', answer: '' },
        { id: 'gri-302-4-q2', question: 'For each material energy saving project implemented during the reporting period, provide: project name, description, baseline consumption, post-implementation consumption, annual energy saved (GJ), CAPEX, OPEX change, payback (years), and verification method.', type: 'text', answer: '' },
        { id: 'gri-302-4-q3', question: 'What cumulative energy savings have been realised since baseline? Provide a list of top projects and outcomes.', type: 'text', answer: '' },
        { id: 'gri-302-4-q4', question: 'Describe measurement & verification (M&V) approach used to quantify savings (IPMVP, engineering calculations, metered before/after).', type: 'text', answer: '' },
        {
            id: 'gri-302-4-t5',
            question: 'Energy saving projects:',
            type: 'table',
            tableHeaders: ['Sr.no.', 'Project name', 'Site / BU', 'Description', 'Baseline energy (GJ / kWh)', 'Post-imp energy (GJ)', 'Annual savings (GJ)', 'CAPEX', 'Payback (yrs)', 'Verification method / evidence'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        { id: 'gri-302-4-q6', question: 'Total energy saved this period (GJ):', type: 'text', answer: '' },
        { id: 'gri-302-4-q7', question: '% of target achieved:', type: 'text', answer: '' },
        { id: 'gri-302-4-q8', question: 'Reasons for under/over performance:', type: 'text', answer: '' }
    ],

    'gri-302-5': [
        { id: 'gri-302-5-q1', question: 'Describe any product / service improvements implemented during the reporting period that reduce energy requirements for the customer or during product use (provide examples).', type: 'text', answer: '' },
        { id: 'gri-302-5-q2', question: 'For each product improvement provide: product name, baseline energy use per unit (kWh/unit or GJ/unit), improved energy use per unit, annual energy savings per unit, number of units sold / deployed, estimated annual aggregate energy reduction. Provide method and assumptions.', type: 'text', answer: '' },
        { id: 'gri-302-5-q3', question: 'Do you provide product energy labels, energy performance testing or customer guidance to reduce energy use? Provide examples and evidence.', type: 'text', answer: '' },
        { id: 'gri-302-5-q4', question: 'How are lifecycle energy impacts considered in product design (LCA studies, eco-design checks)? Provide references.', type: 'text', answer: '' },
        {
            id: 'gri-302-5-t5',
            question: 'Product energy improvements:',
            type: 'table',
            tableHeaders: ['Sr.no.', 'Product / Service', 'Baseline energy use per unit (kWh/GJ)', 'Post-improvement use per unit', 'Units sold / deployed', 'Annual energy saved per unit', 'Total estimated annual savings (GJ)', 'Method / evidence'],
            tableRows: [
                ['', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-303-3': [
        { id: 'gri-303-3-a', question: 'Provide totals: a) Total water withdrawn (all sources) (m³); b) Total withdrawn in water-stressed areas (m³).', type: 'text', answer: '' },
        { id: 'gri-303-3-b', question: 'Describe methods used to identify water-stressed areas (tool name, date/version, threshold used).', type: 'text', answer: '' },
        { id: 'gri-303-3-c', question: 'For each source type, state whether withdrawal is authorised and whether water abstraction licences are in place.', type: 'text', answer: '' },
        { id: 'gri-303-3-d', question: 'If surface/groundwater withdrawal is significant, describe assessments of ecological impacts and how abstraction volumes were set.', type: 'text', answer: '' },
        {
            id: 'gri-303-3-t1',
            question: 'Water withdrawal by source',
            type: 'table',
            tableHeaders: ['#', 'Site / Asset', 'Country / Catchment', 'Source type', 'Withdrawal (m³)', 'Withdrawal in water-stressed area?', 'Method (meter/invoice/estimate)', '% Estimated', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-303-1': [
        { id: 'gri-303-1-a', question: 'Which catchments / river basins do you operate in or source water from? List catchment name and country.', type: 'text', answer: '' },
        { id: 'gri-303-1-b', question: 'Describe the local water context for each catchment: availability, water stress, competing users, and seasonal patterns.', type: 'text', answer: '' },
        { id: 'gri-303-1-c', question: 'Which tools or data sources were used to assess catchment risk and stress (e.g., WRI Aqueduct, local studies)? Include date/version.', type: 'text', answer: '' },
        { id: 'gri-303-1-d', question: 'Identify operations/sites materially dependent on water from these catchments, with rationale.', type: 'text', answer: '' },
        { id: 'gri-303-1-e', question: 'Which stakeholders (communities, other users, regulators) are affected by your water use? How are their views incorporated?', type: 'text', answer: '' },
        { id: 'gri-303-1-f', question: 'Are environmental flow requirements applied when setting abstraction volumes? Provide source/methodology.', type: 'text', answer: '' },
        { id: 'gri-303-1-g', question: 'Have cumulative impacts of withdrawals with other users been assessed? Summarize results and implications.', type: 'text', answer: '' },
        { id: 'gri-303-1-h', question: 'List catchment-level targets or actions (e.g., reduce withdrawal, basin restoration, municipal support). Indicate status.', type: 'text', answer: '' },
        { id: 'gri-303-1-i', question: 'How are catchment risks incorporated into business decisions (site expansion, sourcing, supplier selection)? Provide examples.', type: 'text', answer: '' },
        { id: 'gri-303-1-j', question: 'How often is catchment risk reassessed and who approves changes?', type: 'text', answer: '' },
        {
            id: 'gri-303-1-t1',
            question: 'Catchment interaction mapping',
            type: 'table',
            tableHeaders: ['#', 'Catchment / Basin', 'Country / Region', 'Sites / Operations', 'Water stress level', 'Main competing uses', 'Environmental flow / constraints', 'Stakeholders affected', 'Mitigation actions / status', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-303-management': [
        { id: 'gri-303-mgmt-1', question: 'Do you have a formal Water / Water Stewardship / Effluent policy or a policy that explicitly covers water-related impacts? Provide title, approval body, approval date and version.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-2', question: 'Does the policy state the organisation\'s approach to water stewardship (e.g., reduce withdrawals, protect local ecosystems, prioritise reuse/recycling, apply precaution in water-stressed areas)? Quote the key wording or paste the exact paragraph.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-3', question: 'Do you have catchment-level commitments or targets (e.g., reductions in withdrawals in water-stressed catchments, support for basin restoration)? Provide targets, baselines and target years.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-4', question: 'Does the organisation follow any external water stewardship frameworks or memberships (e.g., CEO Water Mandate, Alliance for Water Stewardship)? Provide membership details and dates.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-5', question: 'Which governance body has ultimate oversight of water strategy and performance (Board / Sustainability Committee / Risk Committee)? Provide TOR or minute references.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-6', question: 'Who has executive accountability for water (title) and who are the operational site owners for water management? Provide escalation lines.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-7', question: 'Describe how water performance is reported to senior management and the Board (report format, KPIs, cadence).', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-8', question: 'Describe the process used to identify and assess water-related impacts and risks (scope, tools, timeframe). Include whether catchment risk assessments or water-stress mapping were used.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-9', question: 'Which sites, operations, products or supply-chain activities have been identified as material for water (list with rationale)?', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-10', question: 'How is local context (seasonality, competing users, environmental flows, cultural water rights) integrated into risk assessments? Cite tools used (e.g., WRI Aqueduct, local studies).', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-11', question: 'How does the organisation engage local communities, other water users and regulators on shared water-resource management? Provide examples and outcomes.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-12', question: 'Describe participation in catchment councils, multi-stakeholder water partnerships, or collaborative interventions to reduce basin stress. Provide project descriptions and contributions.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-13', question: 'How are supplier and customer water impacts identified and managed (procurement criteria, supplier surveys, contractual clauses)?', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-14', question: 'List the key operational controls in place to reduce withdrawal and consumption (e.g., leak detection programs, closed-loop cooling, reuse, metering improvements). For each control indicate coverage (sites / % of production).', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-15', question: 'Describe effluent discharge controls (treatment levels, limits, standard operating procedures) and how discharge standards are set (internal standards vs. regulator limits vs. voluntary higher standards).', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-16', question: 'Provide a list of discharge permits and licences (permit ID, regulator, key limits, expiry date) for all material sites.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-17', question: 'How are exceptions / non-compliances with permits handled and reported? Provide investigation and remediation workflow and recent examples (redacted if required).', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-18', question: 'Describe your metering strategy (types of meters, meter locations, metering coverage by site, calibration frequency).', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-19', question: 'What data systems are used to capture water withdrawal, discharge and consumption (EMS, SCADA, spreadsheets)? Describe data flow from meter → validation → ledger → report.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-20', question: 'Where data are estimated, describe estimation methods, sampling approach and confidence/uncertainty. Provide typical % estimated vs. metered.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-21', question: 'What is the unit of reporting (m³, ML) and conversion rules applied? Provide source of conversion factors or reference standards.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-22', question: 'Which effluent quality parameters are routinely monitored (e.g., BOD, COD, TSS, pH, nutrients, metals, temperature)? Provide sampling frequency and QA/QC procedures.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-23', question: 'How are ambient water quality and receiving waterbody conditions monitored (internal monitoring, regulator data, third-party sampling)?', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-24', question: 'Are there internal minimum standards for discharge quality that exceed regulatory requirements? If yes, provide the standard and rationale.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-25', question: 'How are water-intensive suppliers (e.g., agricultural, processing) engaged to reduce basin impact and improve water efficiency? Provide supplier programme details and % coverage.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-26', question: 'Are product design or packaging changes used to reduce customer water use (e.g., concentrate products, low-water processes)? Provide examples.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-27', question: 'What KPIs and targets does the organisation use for water and effluents? Provide baseline and latest values.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-28', question: 'How are targets cascaded into operations (capex prioritisation, OPEX allowances, incentive metrics)?', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-29', question: 'Describe the incident response plan for major water incidents (spills, unauthorised discharges, drought impacts). Who is the incident owner and what are reporting lines?', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-30', question: 'How are lessons from incidents, audits and stakeholder feedback incorporated into programme improvements? Provide examples of changes implemented.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-31', question: 'Is water data and/or management approach subject to internal audit or external assurance? Provide scope and level (limited/reasonable) and attach the assurance statement.', type: 'text', answer: '' },
        { id: 'gri-303-mgmt-32', question: 'Which water data items are considered most material for assurance?', type: 'text', answer: '' }
    ],

    'gri-303-2': [
        { id: 'gri-303-2-a', question: 'How are significant discharges identified (screening criteria, thresholds, sensitive areas)?', type: 'text', answer: '' },
        { id: 'gri-303-2-b', question: 'For potentially significant discharges, what assessment processes evaluate ecological and human health impacts?', type: 'text', answer: '' },
        { id: 'gri-303-2-c', question: 'List treatment technologies and controls applied at sites (primary/secondary/tertiary, nutrient removal, wetlands).', type: 'text', answer: '' },
        { id: 'gri-303-2-d', question: 'How are discharge limits set (regulatory vs. internal stricter standards)? Provide examples where limits exceed regulations.', type: 'text', answer: '' },
        { id: 'gri-303-2-e', question: 'Describe routine monitoring and QA/QC (parameters, frequency, lab accreditation, chain of custody).', type: 'text', answer: '' },
        { id: 'gri-303-2-f', question: 'How is receiving waterbody condition monitored and linked to discharge characteristics?', type: 'text', answer: '' },
        { id: 'gri-303-2-g', question: 'Outline incident management procedures for unauthorised discharge (notification, containment, investigation, remediation, stakeholder communication).', type: 'text', answer: '' },
        { id: 'gri-303-2-h', question: 'Are upstream pollution reduction measures applied (process/raw material changes)? Provide examples.', type: 'text', answer: '' },
        { id: 'gri-303-2-i', question: 'Describe wastewater reuse programs (internal/external) and volumes reused.', type: 'text', answer: '' },
        { id: 'gri-303-2-j', question: 'How is compliance tracked and reported to regulators and governance bodies? Provide recent performance summary.', type: 'text', answer: '' },
        {
            id: 'gri-303-2-t1',
            question: 'Discharge Point Assessment',
            type: 'table',
            tableHeaders: ['#', 'Site / Asset', 'Discharge Point ID', 'Receiving waterbody / catchment', 'Destination', 'Avg discharge volume (m³ / period)', 'Treatment level', 'Key parameters monitored & avg values', 'Receiving water impact (Y/N)', 'Compliance (Y/N)', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-303-4': [
        { id: 'gri-303-4-a', question: 'Provide totals: a) Total discharge (all destinations) (m³); b) Total discharge to freshwater in water-stressed catchments (m³).', type: 'text', answer: '' },
        { id: 'gri-303-4-b', question: 'Describe monitoring frequency, sampling protocols and laboratory QA/QC.', type: 'text', answer: '' },
        { id: 'gri-303-4-c', question: 'List any non-compliances with discharge limits during the reporting period and remedial actions taken.', type: 'text', answer: '' },
        { id: 'gri-303-4-d', question: 'Where discharged water is reused (internal / external), state volumes and recipients.', type: 'text', answer: '' },
        {
            id: 'gri-303-4-t1',
            question: 'Water discharge by destination',
            type: 'table',
            tableHeaders: ['Sr.no.', 'Site / Asset', 'Receiving waterbody', 'Destination', 'Volume (m³)', 'Freshwater/Other', 'Treatment level', 'Key parameters & avg values', 'Compliance (Y/N)', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-303-5': [
        { id: 'gri-303-5-a', question: 'Provide total water consumption (m³) for reporting period and % change vs prior year with drivers explained.', type: 'text', answer: '' },
        { id: 'gri-303-5-b', question: 'Explain any adjustments for inter-catchment transfers or changes in storage.', type: 'text', answer: '' },
        { id: 'gri-303-5-c', question: 'Provide consumption intensity metrics (m³ / tonne product; m³ / FTE; m³ / revenue). State denominators used.', type: 'text', answer: '' },
        {
            id: 'gri-303-5-t1',
            question: 'Water consumption by site',
            type: 'table',
            tableHeaders: ['Case #', 'Site / Asset', 'Jurisdiction / catchment', 'Water withdrawn (m³)', 'Water discharged (m³)', 'Water consumed (m³) (withdrawal − discharge)', 'Notes (storage changes, transfer to other catchment)', 'Evidence attached'],
            tableRows: [
                ['', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-305-2': [
        {
            id: 'gri-305-2-t1',
            question: 'Scope 2 Emissions Data',
            type: 'table',
            tableHeaders: ['Year', 'Scope 2 GHG Emissions (Location-Based, tCO2e)', 'Scope 2 GHG Emissions (Market-Based, tCO2e)', 'Base Year', 'Methodology', 'Gases Included'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        }
    ],

    'gri-305-3': [
        {
            id: 'gri-305-3-t1',
            question: 'Scope 3 Emissions Data',
            type: 'table',
            tableHeaders: ['Scope 3 Category', 'Emissions (tCO2e)', 'Methodology/Calculation Approach', 'Data Sources', 'Base Year', 'Gases Included'],
            tableRows: [
                ['Purchased goods and services', '', '', '', '', ''],
                ['Capital goods', '', '', '', '', ''],
                ['Fuel- and energy-related activities (not included in Scope 1 or 2)', '', '', '', '', ''],
                ['Upstream transportation and distribution', '', '', '', '', ''],
                ['Waste generated in operations', '', '', '', '', ''],
                ['Business travel', '', '', '', '', ''],
                ['Employee commuting', '', '', '', '', ''],
                ['Downstream transportation and distribution', '', '', '', '', ''],
                ['Processing of sold products', '', '', '', '', ''],
                ['Use of sold products', '', '', '', '', ''],
                ['End-of-life treatment of sold products', '', '', '', '', ''],
                ['Franchises', '', '', '', '', ''],
                ['Investments', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-305-4': [
        {
            id: 'gri-305-4-q1',
            question: 'Emissions Intensity Data',
            type: 'table',
            tableHeaders: ['Year', 'Intensity Metric (e.g., tCO2e/unit)', 'Scope(s) Included (1, 2, 3)', 'Base Year', 'Methodology'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        { id: 'gri-305-4-q2', question: 'What intensity ratios does your organization use (e.g., tCO2e per unit of production, per employee, per revenue)?', type: 'text', answer: '' }
    ],

    'gri-305-5': [
        {
            id: 'gri-305-5-t1',
            question: 'GHG Reductions from Initiatives',
            type: 'table',
            tableHeaders: ['Year', 'Reduction Amount (tCO2e)', 'Scope(s)', 'Initiative/Action Taken', 'Methodology Used to Calculate Reduction'],
            tableRows: [['', '', '', '', '']],
            answer: []
        }
    ],

    'gri-305-6': [
        {
            id: 'gri-305-6-q1',
            question: 'Emissions of ozone-depleting substances (ODS):',
            type: 'table',
            tableHeaders: ['Year', 'ODS Emissions (metric tons CFC-11 eq.)', 'Substance(s)', 'Production', 'Imports', 'Exports', 'Methodology Used'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-305-7': [
        {
            id: 'gri-305-7-q1',
            question: 'Other significant air emissions:',
            type: 'table',
            tableHeaders: ['Year', 'NOx (metric tons)', 'SOx (metric tons)', 'Volatile Organic Compounds (VOCs, metric tons)', 'Particulate Matter (PM, metric tons)', 'Hazardous Air Pollutants (HAPs, metric tons)', 'Persistent Organic Pollutants (POPs, metric tons)'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],
    // Additional Social Standards
    'gri-403-management': [
        { id: 'gri-403-mgmt-1', question: 'What OHS policy/commitments are in place (e.g., compliance with law, elimination of hazards, hierarchy of controls, worker participation, fitness for work, mental health, non-retaliation)?', type: 'table', tableHeaders: ['Policy/Commitment', 'Scope (Global/Region/Site)', 'Applies to (Employees/Other Workers)', 'Public? (Yes/No)', 'Owner (Role)', 'Last Updated', 'Link/Doc ID'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-403-mgmt-2', question: 'Who is accountable for OHS at executive and site levels? Describe roles, committees, and reporting lines.', type: 'table', tableHeaders: ['Responsibility Area', 'Executive Oversight', 'Day-to-Day Owner', 'Worker Rep Interface (Union/Committee)', 'Review Cadence'], tableRows: [['OHS Policy & System', '', '', '', ''],['Risk Assessment & Controls', '', '', '', ''],['Incident Investigation', '', '', '', ''],['Emergency Preparedness', '', '', '', ''],['Contractor/Others\' OHS', '', '', '', '']], answer: [] },
        { id: 'gri-403-mgmt-3', question: '403-1 Occupational Health & Safety Management System: Describe your OHSMS (scope, processes, standard(s) applied, certification).', type: 'table', tableHeaders: ['Item', 'Description'], tableRows: [['Standard(s) used (ISO 45001/other/none)', ''],['Certification (sites & expiry)', ''],['OHSMS scope (entities/activities)', ''],['Integration with business processes (procurement, MOC, audits)', '']], answer: [] },
        { id: 'gri-403-mgmt-4', question: '403-2 Hazard Identification, Risk Assessment & Incident Investigation: Describe processes and involvement of workers; outline reporting and investigation.', type: 'table', tableHeaders: ['Element', 'Description / KPI'], tableRows: [['Reporting channels (app/line mgr/hotline)', ''],['Investigation method (e.g., 5-Why, TapRooT)', ''],['Closure SLA (days)', ''],['Verification of actions (who/how)', '']], answer: [] },
        { id: 'gri-403-mgmt-5', question: 'Summarize your top hazards and related controls (apply hierarchy of controls).', type: 'table', tableHeaders: ['Hazard', 'Affected Workers', 'Key Controls (Eliminate/Substitute/Engineer/Admin/PPE)', 'Residual Risk (L/M/H)'], tableRows: [['', '', '', '']], answer: [] },
        { id: 'gri-403-mgmt-6', question: '403-3 Occupational Health Services: Describe services (internal/external), confidentiality safeguards, medical surveillance, fitness-for-work.', type: 'table', tableHeaders: ['Service', 'Provider (Int/Ext)', 'Coverage (Sites/Workers)', 'Confidentiality Measures', 'Evidence/ID'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-403-mgmt-7', question: '403-4 Worker Participation, Consultation & Communication on OHS: Formal mechanisms, frequency and coverage.', type: 'table', tableHeaders: ['Country/Site', 'Body Type (Joint OHS Committee/Safety Rep/Other)', 'Coverage of Workforce (%)', 'Meeting Frequency', 'Minutes/ID'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-403-mgmt-8', question: '403-5 Worker Training on OHS: Induction, job-specific, high-risk permits, refresher cadence; competency evaluation.', type: 'table', tableHeaders: ['Program', 'Audience', 'Mandatory (Y/N)', 'Completions (#)', 'Hours Delivered', 'Evidence (LMS ID)'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-403-mgmt-9', question: '403-6 Promotion of Worker Health (Non-occupational): Programs and outcomes.', type: 'table', tableHeaders: ['Program', 'Availability (Sites/Workers)', 'Participation (%)', 'Outcomes/Indicators', 'Notes'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-403-mgmt-10', question: '403-7 Prevention & Mitigation of OHS Impacts Linked to Business Relationships: Controls for suppliers/contractors/partners.', type: 'table', tableHeaders: ['Partner Type (Contractor/Supplier)', 'Pre-Qual Criteria', 'Onboarding Requirements', 'Monitoring/Audit', 'Consequence Management'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-403-mgmt-11', question: '403-8 Workers Covered by an OHS Management System: Provide coverage.', type: 'table', tableHeaders: ['Worker Category', 'Avg # Workers', 'Covered by OHSMS (#)', 'Coverage (%)', 'Covered by Certified OHSMS (#)', 'Certified Coverage (%)'], tableRows: [['Employees', '', '', '', '', ''],['Other workers (specify types)', '', '', '', '', ''],['TOTAL', '', '', '', '', '']], answer: [] }
    ],

    'gri-404-management': [
        { id: 'gri-404-mgmt-1', question: 'What training & education policies/commitments are in place (e.g., equal access to learning, compliance training, minimum annual learning hours, tuition assistance, study leave, certification support, transition assistance, non-retaliation for development requests)?', type: 'table', tableHeaders: ['Policy/Commitment', 'Scope (Global/Region/Site)', 'Applies to (FT/PT/Temp)', 'Public? (Yes/No)', 'Owner (Role)', 'Last Updated', 'Link/Doc ID'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-404-mgmt-2', question: 'How are these policies communicated (onboarding, handbook, LMS, intranet, town halls)? In which languages?', type: 'text', answer: '' },
        { id: 'gri-404-mgmt-3', question: 'Who is accountable for Training & Education? Provide roles and review cadence.', type: 'table', tableHeaders: ['Responsibility Area', 'Executive Oversight', 'Day-to-Day Owner', 'Supporting Functions', 'Review Frequency'], tableRows: [['Learning strategy & budget', '', '', '', ''],['Needs analysis & planning', '', '', '', ''],['Delivery (LMS/classroom/vendor)', '', '', '', ''],['Certification/licensing compliance', '', '', '', ''],['Performance & career reviews', '', '', '', '']], answer: [] },
        { id: 'gri-404-mgmt-4', question: 'What resources are allocated (budget, platforms, vendors)?', type: 'table', tableHeaders: ['Item', 'Description', 'Amount/Level', 'Notes'], tableRows: [['Annual training budget', '', '', ''],['LMS/platforms in use', '', '', ''],['External providers', '', '', '']], answer: [] },
        { id: 'gri-404-mgmt-5', question: 'How are learning needs identified (skills mapping, regulatory requirements, IDPs, manager requests, succession planning, audits)?', type: 'text', answer: '' },
        { id: 'gri-404-mgmt-6', question: 'Provide your annual learning plan highlights (priority skill areas, target audiences, mandatory vs optional).', type: 'table', tableHeaders: ['Skill/Topic Area', 'Audience', 'Mandatory? (Y/N)', 'Target Coverage (%)', 'Planned Hours per Learner', 'Notes'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-404-mgmt-7', question: 'How do you ensure equal access to training (shift workers, remote sites, part-time/temporary workers, parents/carers, accessibility needs)? List accommodations.', type: 'text', answer: '' },
        { id: 'gri-404-mgmt-8', question: 'What delivery modes are used? Provide participation data.', type: 'table', tableHeaders: ['Program/Mode', 'Hours Delivered', 'Participants (#)', 'Completion Rate (%)', 'Credential/Certification Outcome', 'Evidence (LMS/ID)'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-404-mgmt-9', question: 'How is training effectiveness evaluated? Provide recent results/actions.', type: 'table', tableHeaders: ['Program', 'Evaluation Method', 'Result/Score', 'Business Outcome Indicator', 'Improvement Actions'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-404-mgmt-10', question: 'Describe your career frameworks (competency models, learning pathways, mentorship, coaching, tuition aid). What % of employees have current Individual Development Plans (IDPs)?', type: 'table', tableHeaders: ['Item', 'Coverage/Count', 'Notes'], tableRows: [['Employees with current IDPs (%)', '', ''],['Active mentoring/coaching pairs (#)', '', ''],['Certifications attained in period (#)', '', ''],['Internal transfers/promotions (# and %)', '', '']], answer: [] },
        { id: 'gri-404-mgmt-11', question: 'What are the key risks/opportunities (skill shortages, technology shifts, regulatory changes, attrition risk, future-skills initiatives)?', type: 'table', tableHeaders: ['Risk/Opportunity', 'Location/Unit', 'Root Cause(s)', 'Affected Groups', 'Controls/Programs', 'Residual Risk (L/M/H)', 'Planned Actions & Timeline'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-404-mgmt-12', question: 'List your targets and current status.', type: 'table', tableHeaders: ['Topic', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Owner', 'Status (On Track/At Risk)'], tableRows: [['', '', '', '', '', '']], answer: [] }
    ],

    'gri-404-1': [
        { id: 'gri-404-1-q0', question: 'State methodology used to calculate average hours (what counts as “training hour,” included delivery modes, source systems).', type: 'text', answer: '' },
        { id: 'gri-404-1-q1', question: 'Provide total headcount and total training hours (employees only).', type: 'table', tableHeaders: ['Metric', 'Number'], tableRows: [['Total employees (average headcount)', ''],['Total training hours (employees)', '']], answer: [] },
        { id: 'gri-404-1-q2', question: 'Average training hours per employee by gender.', type: 'table', tableHeaders: ['Gender', 'Employees (#)', 'Training Hours', 'Avg Hours per Employee'], tableRows: [['Women', '', '', ''],['Men', '', '', ''],['Non-binary/Other', '', '', ''],['Undisclosed', '', '', ''],['TOTAL', '', '', '']], answer: [] },
        { id: 'gri-404-1-q3', question: 'Average training hours per employee by employee category.', type: 'table', tableHeaders: ['Employee Category', 'Employees (#)', 'Training Hours', 'Avg Hours per Employee'], tableRows: [['', '', '', '']], answer: [] },
        { id: 'gri-404-1-q4', question: 'Regional/site breakdown.', type: 'table', tableHeaders: ['Region/Site', 'Employees (#)', 'Training Hours', 'Avg Hours per Employee'], tableRows: [['', '', '', '']], answer: [] }
    ],

    'gri-405-1': [
        { id: 'gri-405-1-q1', question: 'Provide the composition of governance bodies by gender and age group.', type: 'table', tableHeaders: ['Governance Body', 'Total Members', 'Women', 'Men', 'Non-binary/Other', 'Undisclosed', '<30', '30–50', '>50', 'Independent Members (#)', 'Notes'], tableRows: [['Board of Directors', '', '', '', '', '', '', '', '', '', ''],['Executive Committee', '', '', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-405-1-q2', question: 'Provide the employee composition by employee category, gender, and age group.', type: 'table', tableHeaders: ['Employee Category', 'Total Employees', 'Women', 'Men', 'Non-binary/Other', 'Undisclosed', '<30', '30–50', '>50', 'Notes'], tableRows: [['Senior Management', '', '', '', '', '', '', '', '', ''],['Middle Management', '', '', '', '', '', '', '', '', ''],['Professional', '', '', '', '', '', '', '', '', ''],['Technician/Skilled Trades', '', '', '', '', '', '', '', '', ''],['Operator/Frontline', '', '', '', '', '', '', '', '', ''],['Administrative/Support', '', '', '', '', '', '', '', '', ''],['TOTAL', '', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-405-1-q3', question: 'Provide regional/site breakdown for employees or governance bodies if material.', type: 'table', tableHeaders: ['Region/Site', 'Group (Gov Body/Emp Cat)', 'Total', 'Women', 'Men', 'Non-binary/Other', 'Undisclosed', '<30', '30–50', '>50'], tableRows: [['', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-405-1-q4', question: 'Provide narrative context (e.g., pipeline constraints, outreach initiatives, legal constraints).', type: 'text', answer: '' }
    ],

    // GRI 413 Questions (Local Communities) - Comprehensive Management Approach
    'gri-413-management': [
        {
            id: 'gri-413-mgmt-1',
            question: 'What policies, guidelines, or management systems does your organization use to manage local community engagement?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-2',
            question: 'Which operations, projects, or sites are included under this topic? Please list them with location and reason for inclusion:',
            type: 'table',
            tableHeaders: ['Operation / Project', 'Location', 'Reason for inclusion'],
            tableRows: [
                ['', '', ''],
                ['', '', ''],
                ['', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-mgmt-3',
            question: 'Who is responsible for local community engagement at the corporate level? Please provide role/title and department.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-4',
            question: 'Who is responsible at the site/project level?',
            type: 'table',
            tableHeaders: ['Operation / Project', 'Contact Name & Role', 'Department', 'Responsibility', 'Reporting Frequency'],
            tableRows: [
                ['', '', '', '', ''],
                ['', '', '', '', ''],
                ['', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-mgmt-5',
            question: 'List internal policies and external commitments your organization follows related to local communities.',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Internal / External', 'Scope / Notes'],
            tableRows: [
                ['', '', ''],
                ['', '', ''],
                ['', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-mgmt-6',
            question: 'Do you have specific procedures for Indigenous Peoples or vulnerable groups? If yes, please describe.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-7',
            question: 'How do you identify and prioritize local stakeholder groups?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-8',
            question: 'For each operation, which engagement methods are used?',
            type: 'table',
            tableHeaders: ['Operation', 'Stakeholder Groups', 'Engagement Methods', 'Frequency', 'Lead / Contact', 'Notes'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-mgmt-9',
            question: 'Describe how community impact assessments are conducted (method, frequency, responsible party).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-10',
            question: 'How do you determine if an impact is "significant"?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-11',
            question: 'Were FPIC (Free, Prior, Informed Consent) or equivalent procedures applied where required?',
            type: 'table',
            tableHeaders: ['Assessment Type', 'Date', 'Scope', 'Conducted by', 'Key Findings', 'Follow-up Actions'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-mgmt-12',
            question: 'Describe the grievance mechanisms available to local communities (channels, accessibility, confidentiality).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-13',
            question: 'How are grievances recorded, investigated, and resolved?',
            type: 'table',
            tableHeaders: ['Mechanism', 'Access Method', 'Operating Hours', 'Responsible Office', '# Received', '# Closed', 'Avg Resolution Time (days)'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-mgmt-14',
            question: 'Describe your community development strategy (objectives, criteria, expected outcomes).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-15',
            question: 'How do you avoid creating dependencies or negative effects?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-16',
            question: 'Community Development Programs:',
            type: 'table',
            tableHeaders: ['Programme Name', 'Start/End', 'Objective', 'Geographic Focus', 'Budget', 'Partner(s)', '# Beneficiaries'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-mgmt-17',
            question: 'List KPIs used to measure effectiveness of community engagement and programs:',
            type: 'table',
            tableHeaders: ['KPI', 'Definition', 'Baseline', 'Latest Value', 'Target', 'Data Source', 'Responsible'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-mgmt-18',
            question: 'How do you evaluate the effectiveness of your management approach? (Audits, reviews, etc.)',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-19',
            question: 'How are community risks integrated into enterprise risk management? Give an example.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-20',
            question: 'Describe how mitigation hierarchy (avoid → minimize → restore → compensate) is applied.',
            type: 'text',
            answer: ''
        }
    ],

    'gri-413-1': [
        {
            id: 'gri-413-1-q1',
            question: 'Operations with community engagement, impact assessments, and development programs:',
            type: 'table',
            tableHeaders: ['Operation/Project', 'Location', 'Engagement Conducted? (Y/N)', 'Date(s)', 'Impact Assessment Completed? (Y/N + Date)', 'Development Program Implemented? (Y/N)', 'Short Description'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-1-q2',
            question: 'Which stakeholder groups were involved? Provide numbers if possible.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-1-q3',
            question: 'For each impact assessment: describe methodology, scope, key findings, and actions implemented.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-1-q4',
            question: 'For each development program: list objectives, beneficiaries (disaggregated by sex, age, Indigenous status), total spend, and outcomes.',
            type: 'table',
            tableHeaders: ['Programme', 'Beneficiaries Male', 'Beneficiaries Female', 'Beneficiaries Indigenous / Vulnerable', '# Households Reached', 'Total Spend'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-413-2': [
        {
            id: 'gri-413-2-q1',
            question: 'Operations with significant actual and potential negative impacts on local communities:',
            type: 'table',
            tableHeaders: ['Operation/Project', 'Location', 'Actual / Potential', 'Nature of Impact', 'Stakeholder Groups Affected', 'Date Identified', 'Actions Taken', 'Status', 'Evidence'],
            tableRows: [
                ['', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-413-2-q2',
            question: 'Describe context, significance, and community engagement.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-2-q3',
            question: 'If displacement or loss of access occurred, provide Resettlement Action Plan (RAP) or equivalent.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-2-q4',
            question: 'Number of grievances, timelines, resolution status, and monitoring.',
            type: 'text',
            answer: ''
        }
    ],

    // GRI 406 Questions (Non-discrimination)
    'gri-406-management': [
        { id: 'gri-406-mgmt-1', question: 'What policies/commitments govern non-discrimination, equal opportunity, anti-harassment, bullying prevention, reasonable accommodation, and non-retaliation?', type: 'table', tableHeaders: ['Policy/Commitment', 'Scope (Global/Region/Site)', 'Applies to (FT/PT/Temp/Applicants/Other Workers*)', 'Public? (Y/N)', 'Owner (Role)', 'Last Updated', 'Link/Doc ID'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-2', question: 'Which protected grounds are explicitly covered? Tick all that apply and add any that are jurisdiction-specific.', type: 'table', tableHeaders: ['Protected Ground', 'Covered? (Y/N)', 'Notes (local definitions/exceptions)'], tableRows: [['Race/colour/ethnic origin', '', ''],['Nationality/social origin/caste', '', ''],['Sex/gender', '', ''],['Gender identity/expression', '', ''],['Sexual orientation', '', ''],['Pregnancy/parental/family status', '', ''],['Marital/civil status', '', ''],['Age', '', ''],['Disability/neurodiversity', '', ''],['Genetic/medical condition/HIV status', '', ''],['Religion/belief', '', ''],['Political opinion', '', ''],['Union membership/worker representation', '', ''],['Language/place of birth', '', ''],['Other (specify)', '', '']], answer: [] },
        { id: 'gri-406-mgmt-3', question: 'How are these policies communicated to workers and applicants? In which languages?', type: 'text', answer: '' },
        { id: 'gri-406-mgmt-4', question: 'Do policies align with applicable laws/standards across all locations?', type: 'text', answer: '' },
        { id: 'gri-406-mgmt-5', question: 'Who is accountable for non-discrimination (Board/committee, executives, HR/ER, site leaders, hotline owner)?', type: 'table', tableHeaders: ['Responsibility Area', 'Executive Oversight', 'Day-to-Day Owner', 'Independence/Separation', 'Review Frequency'], tableRows: [['Policy ownership & updates', '', '', '', ''],['Case intake & triage', '', '', '', ''],['Investigations', '', '', '', ''],['Remedies/discipline', '', '', '', ''],['Analytics & reporting', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-6', question: 'What resources are allocated (budget, tools/platforms, external investigators/advisors, translation services)?', type: 'table', tableHeaders: ['Item', 'Description', 'Amount/Level', 'Notes'], tableRows: [['Annual budget', '', '', ''],['Case mgmt/hotline platform', '', '', ''],['External investigators/counsel', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-7', question: 'Which channels exist to raise concerns? Are they anonymous and available 24/7?', type: 'table', tableHeaders: ['Channel', 'Anonymous (Y/N)', '24/7 (Y/N)', 'Languages', 'Access (Phone/Web/App/In-person)', 'Available to (Emp/Other Workers/Applicants)', 'Confidentiality Safeguards'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-8', question: 'Are channels accessible to all worker categories and applicants? List accommodations.', type: 'text', answer: '' },
        { id: 'gri-406-mgmt-9', question: 'How is non-retaliation ensured and monitored?', type: 'text', answer: '' },
        { id: 'gri-406-mgmt-10', question: 'Describe the standard investigation workflow with SLA timelines.', type: 'table', tableHeaders: ['Step', 'Owner', 'Target SLA (days)', 'Documentation/Evidence', 'Quality Controls'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-11', question: 'How is privacy protected (data minimization, secure storage, access controls, retention period)?', type: 'text', answer: '' },
        { id: 'gri-406-mgmt-12', question: 'What training is provided? Provide coverage.', type: 'table', tableHeaders: ['Program', 'Audience', 'Mandatory (Y/N)', 'Participants (#)', 'Completion Rate (%)', 'Evidence (LMS ID)'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-13', question: 'Identify key risks/opportunities and planned actions.', type: 'table', tableHeaders: ['Risk/Opportunity', 'Location/Unit', 'Root Cause(s)', 'Affected Groups', 'Controls in Place', 'Residual Risk (L/M/H)', 'Planned Actions & Timeline'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-14', question: 'Which remedies/corrective actions are available and how are they applied?', type: 'table', tableHeaders: ['Action Type', 'When Applied (Criteria)', 'Decision Maker', 'Tracking Method', 'Notes'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-15', question: 'How are non-discrimination expectations extended to business partners?', type: 'table', tableHeaders: ['Partner Type', 'Contractual Clauses (Y/N)', 'Training Required (Y/N)', 'Reporting/Hotline Access (Y/N)', 'Audit/Monitoring', 'Consequence Management'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-16', question: 'List current targets and status.', type: 'table', tableHeaders: ['Topic', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Owner', 'Status (On Track/At Risk)'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-406-mgmt-17', question: 'Provide your monitoring dashboard.', type: 'table', tableHeaders: ['KPI', 'Definition', 'FY (Prior)', 'FY (Current)', 'Trend (↑/↓/→)', 'Corrective/Preventive Actions'], tableRows: [['Case substantiation rate (%)', '', '', '', '', ''],['Case closure within SLA (%)', '', '', '', '', ''],['Avg time to close (days)', '', '', '', '', ''],['Retaliation cases (no.)', '', '', '', '', ''],['Awareness score (%)', '', '', '', '', '']], answer: [] }
    ],

    'gri-406-1': [
        { id: 'gri-406-1-q1', question: 'Provide totals for incidents of discrimination (employees and other workers/applicants separately if tracked).', type: 'table', tableHeaders: ['Group', 'Incidents Reported (No.)', 'Incidents Closed (No.)', 'Incidents Substantiated (No.)', 'Incidents Unsubstantiated (No.)', 'Incidents Pending at Period End (No.)'], tableRows: [['Employees', '', '', '', '', ''],['Other workers/applicants', '', '', '', '', ''],['TOTAL', '', '', '', '', '']], answer: [] },
        { id: 'gri-406-1-q2', question: 'Provide breakdown by alleged basis (protected ground).', type: 'table', tableHeaders: ['Alleged Basis', 'Reported (No.)', 'Substantiated (No.)', 'Key Context/Notes'], tableRows: [['Race/ethnicity', '', '', ''],['Sex/gender', '', '', ''],['Sexual orientation', '', '', ''],['Gender identity/expression', '', '', ''],['Age', '', '', ''],['Disability', '', '', ''],['Religion/belief', '', '', ''],['Nationality/social origin/caste', '', '', ''],['Union membership/worker rep', '', '', ''],['Other (specify)', '', '', '']], answer: [] },
        { id: 'gri-406-1-q3', question: 'Provide breakdown by location and function (if material).', type: 'table', tableHeaders: ['Country/Site', 'Function/Unit', 'Reported (No.)', 'Substantiated (No.)', 'Notes'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-406-1-q4', question: 'For closed and substantiated cases, indicate the status and corrective actions taken.', type: 'table', tableHeaders: ['Case ID (anonymized)', 'Outcome Status (Resolved/Remedy Ongoing)', 'Corrective/Disciplinary Actions Applied', 'Remedies to Affected Person(s)', 'Policy/Process Changes', 'Closure Date', 'Days to Close'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-406-1-q5', question: 'Where cases were unsubstantiated, note if preventive measures were implemented.', type: 'table', tableHeaders: ['Case Group', 'Preventive Measure', 'Audience/Coverage', 'Completion/Status', 'Notes'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-406-1-q6', question: 'Report retaliation concerns related to discrimination cases (if any) and outcomes.', type: 'table', tableHeaders: ['Metric', 'Number', 'Notes'], tableRows: [['Retaliation complaints received', '', ''],['Substantiated retaliation cases', '', ''],['Remedies/discipline applied', '', '']], answer: [] },
        { id: 'gri-406-1-q7', question: 'Provide key calculated metrics.', type: 'table', tableHeaders: ['Metric', 'Formula', 'Result'], tableRows: [['Substantiation rate (%)', 'Substantiated ÷ Closed × 100', ''],['Closure within SLA (%)', 'Closed on/before SLA ÷ Closed × 100', ''],['Avg days to close', 'Sum of days to close ÷ Closed', ''],['% cases with documented remedy', 'Cases with remedy ÷ Substantiated × 100', '']], answer: [] },
        { id: 'gri-406-1-q8', question: 'Describe themes and lessons learned and planned improvements for next period.', type: 'text', answer: '' }
    ],

    // GRI 407 Questions (Freedom of Association)
    'gri-407-management': [
        {
            id: 'gri-407-mgmt-1',
            question: 'What policies does your organization have regarding freedom of association and collective bargaining?',
            type: 'text',
            answer: ''
        }
    ],

    'gri-407-1': [
        {
            id: 'gri-407-1-q1',
            question: 'Operations and suppliers in which the right to freedom of association and collective bargaining may be at risk:',
            type: 'table',
            tableHeaders: ['Operation/Supplier', 'Location', 'Type of Risk', 'Risk Assessment Conducted', 'Measures Taken', 'Status'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 408 Questions (Child Labor)
    'gri-408-management': [
        {
            id: 'gri-408-mgmt-1',
            question: 'What child labor policies and due diligence procedures does your organization have?',
            type: 'text',
            answer: ''
        }
    ],

    'gri-408-1': [
        {
            id: 'gri-408-1-q1',
            question: 'Operations and suppliers at significant risk for incidents of child labor:',
            type: 'table',
            tableHeaders: ['Operation/Supplier', 'Location', 'Type of Risk', 'Risk Assessment Method', 'Measures Taken', 'Monitoring Results'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 409 Questions (Forced Labor)
    'gri-409-management': [
        {
            id: 'gri-409-mgmt-1',
            question: 'What forced or compulsory labor policies and procedures does your organization have?',
            type: 'text',
            answer: ''
        }
    ],

    'gri-409-1': [
        {
            id: 'gri-409-1-q1',
            question: 'Operations and suppliers at significant risk for incidents of forced or compulsory labor:',
            type: 'table',
            tableHeaders: ['Operation/Supplier', 'Location', 'Type of Risk', 'Risk Assessment Conducted', 'Measures Taken', 'Results'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 402 Questions (Labor Relations)
    'gri-402-management': [
        { id: 'gri-402-mgmt-1', question: 'Which policies/commitments govern labor–management relations (e.g., freedom of association, collective bargaining, consultation before operational changes, non-retaliation, restructuring/downsizing policy)?', type: 'table', tableHeaders: ['Policy/Commitment', 'Scope (Global/Region/Site)', 'Applies to (FT/PT/Temp)', 'Public? (Yes/No)', 'Owner (Role)', 'Last Updated', 'Link/Doc ID'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-402-mgmt-2', question: 'How are these policies communicated to workers and worker representatives (e.g., onboarding, handbook, intranet, town halls)? In which languages?', type: 'text', answer: '' },
        { id: 'gri-402-mgmt-3', question: 'Do these policies align with applicable national laws and ILO principles on freedom of association/collective bargaining across all locations?', type: 'text', answer: '' },
        { id: 'gri-402-mgmt-4', question: 'Who is accountable for labor–management relations and for engaging with unions/works councils/employee forums?', type: 'text', answer: '' },
        { id: 'gri-402-mgmt-5', question: 'What worker representation bodies exist by site?', type: 'table', tableHeaders: ['Country/Site', 'Body Type (Union/Works Council/Other)', 'Coverage (% of site employees)', 'Meets How Often?', 'Contact/Agreement IDs'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-402-mgmt-6', question: 'What percentage of employees are covered by collective bargaining agreements (CBAs), by country/site?', type: 'table', tableHeaders: ['Country/Site', 'Avg Headcount', 'Employees Covered by CBA', 'Coverage %', 'Main CBA Name/ID', 'Expiry/Renewal Date'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-402-mgmt-7', question: 'List all active CBAs/MOUs relevant to consultation/notice on operational changes, including any enhanced provisions beyond legal minimums.', type: 'text', answer: '' },
        { id: 'gri-402-mgmt-8', question: 'What key risks/opportunities do you see in labor–management relations?', type: 'table', tableHeaders: ['Risk/Opportunity', 'Location/Unit', 'Root Cause(s)', 'Affected Worker Group(s)', 'Controls in Place', 'Residual Risk (Low/Med/High)', 'Planned Actions & Timeline'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-402-mgmt-9', question: 'What training is provided to managers/HR/worker reps on lawful organizing, good-faith bargaining, consultation protocols, and change communications?', type: 'table', tableHeaders: ['Program', 'Audience', 'Mandatory (Yes/No)', 'Completion Rate (%)', 'Evidence (LMS/Record ID)'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-402-mgmt-10', question: 'What formal channels exist to raise labor–management concerns? Are they accessible to all worker categories (FT/PT/Temp)?', type: 'text', answer: '' },
        { id: 'gri-402-mgmt-11', question: 'Provide case metrics for the reporting period.', type: 'table', tableHeaders: ['Metric', 'Number', 'Notes'], tableRows: [['Employment-related grievances received', '', ''],['Grievances resolved within target timeframe', '', ''],['Cases escalated to mediation/arbitration', '', ''],['Work stoppages (number of incidents)', '', ''],['Total days lost due to work stoppages', '', '']], answer: [] },
        { id: 'gri-402-mgmt-12', question: 'What objectives/targets relate to labor–management relations?', type: 'table', tableHeaders: ['Topic', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Resources/Budget', 'Status (On Track/At Risk)'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-402-mgmt-13', question: 'How do you monitor performance and act on findings?', type: 'text', answer: '' }
    ],

    'gri-402-1': [
        { id: 'gri-402-1-q1', question: 'What is your global standard (if any) for minimum notice and consultation prior to operational changes (in days/weeks)?', type: 'text', answer: '' },
        { id: 'gri-402-1-q2', question: 'Legal and CBA minimum notice/consultation requirements by country/site.', type: 'table', tableHeaders: ['Country/Site', 'Legal Min Notice (days)', 'CBA Min Notice (days)', 'Consultation Required? (Yes/No)', 'Negotiation Required? (Yes/No)', 'Worker Categories Covered', 'Exceptions (e.g., force majeure)', 'Evidence (Law/CBA/Policy ID)'], tableRows: [['', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-402-1-q3', question: 'For each operational change during the reporting period, provide details on notice given and engagement with worker representatives.', type: 'table', tableHeaders: ['Change ID', 'Change Type', 'Country/Site', 'Affected Employees (No.)', 'Decision Date', 'Date Worker Reps Notified', 'Date Employees Notified', 'Notice Given (days)', 'Required Min (days)', 'On-Time? (Met/Short/Exceeded)', 'Consultation/Negotiation Held? (Yes/No)', 'Mitigation Measures', 'Grievances Filed (No.)', 'Outcome/Status'], tableRows: [['', '', '', '', '', '', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-402-1-q4', question: 'Where the notice provided was shorter than the requirement, explain reasons and remedial actions.', type: 'text', answer: '' },
        { id: 'gri-402-1-q5', question: 'Provide calculated metrics for the reporting period.', type: 'table', tableHeaders: ['Metric', 'Formula', 'Result'], tableRows: [['Employees covered by legal/CBA notice provisions (%)', '(Employees in scope ÷ total employees) × 100', ''],['On-time notice rate for operational changes (%)', '(Changes meeting/exceeding required notice ÷ total relevant changes) × 100', ''],['Average actual notice given (days)', 'Sum of notice days ÷ number of changes', ''],['Avg variance vs required (days)', 'Average actual notice − average required', '']], answer: [] },
        { id: 'gri-402-1-q6', question: 'How are notice and consultation communications delivered, and how is evidence retained?', type: 'text', answer: '' },
        { id: 'gri-402-1-q7', question: 'Do requirements differ by worker category? If yes, describe.', type: 'text', answer: '' },
        { id: 'gri-402-1-q8', question: 'What measures are used to mitigate negative impacts of operational changes on employees?', type: 'text', answer: '' },
        { id: 'gri-402-1-q9', question: 'Systemic issues or lessons learned and planned improvements.', type: 'text', answer: '' }
    ],
    // GRI 403 Additional Questions
    'gri-403-1': [
        { id: 'gri-403-1-q1', question: 'Describe your OHS management system (OHSMS): scope, processes, standard(s) applied (e.g., ISO 45001), and certification status.', type: 'table', tableHeaders: ['Item', 'Description'], tableRows: [['Standard(s) used (ISO 45001/other/none)', ''],['Certification (sites & expiry)', ''],['OHSMS scope (entities/activities)', ''],['Integration with business processes (procurement, MOC, audits)', '']], answer: [] },
        { id: 'gri-403-1-q2', question: 'Provide site coverage and certification details.', type: 'table', tableHeaders: ['Country/Site', 'Avg Headcount', 'In OHSMS Scope? (Y/N)', 'Certified? (Y/N)', 'Cert Standard', 'Cert No./Expiry'], tableRows: [['', '', '', '', '', '']], answer: [] }
    ],

    'gri-403-8': [
        { id: 'gri-403-8-q1', question: 'Provide the number and percentage of employees and other workers whose work and/or workplace you control that are covered by the OHSMS (and certified portions).', type: 'table', tableHeaders: ['Worker Category', 'Avg # Workers', 'Covered by OHSMS (#)', 'Coverage (%)', 'Covered by Certified OHSMS (#)', 'Certified Coverage (%)'], tableRows: [['Employees', '', '', '', '', ''],['Other workers (specify types)', '', '', '', '', ''],['TOTAL', '', '', '', '', '']], answer: [] }
    ],

    'gri-403-2': [
        { id: 'gri-403-2-q1', question: 'Describe processes for hazard identification (incl. non-routine tasks, emergencies, remote/field work) and risk assessment methodology (likelihood × severity, bow-tie, etc.).', type: 'text', answer: '' },
        { id: 'gri-403-2-q2', question: 'How are workers and their representatives involved in hazard ID and risk controls? Can workers remove themselves from imminent danger without retaliation?', type: 'text', answer: '' },
        { id: 'gri-403-2-q3', question: 'Outline incident/near-miss reporting and investigation (root cause analysis used, corrective/preventive actions, verification of effectiveness).', type: 'table', tableHeaders: ['Element', 'Description / KPI'], tableRows: [['Reporting channels (app/line mgr/hotline)', ''],['Investigation method (e.g., 5-Why, TapRooT)', ''],['Closure SLA (days)', ''],['Verification of actions (who/how)', '']], answer: [] },
        { id: 'gri-403-2-q4', question: 'Summarize your top hazards and related controls (apply hierarchy of controls).', type: 'table', tableHeaders: ['Hazard', 'Affected Workers', 'Key Controls (Eliminate/Substitute/Engineer/Admin/PPE)', 'Residual Risk (L/M/H)'], tableRows: [['', '', '', '']], answer: [] }
    ],

    'gri-403-3': [
        {
            id: 'gri-403-3-q1',
            question: 'Occupational health services:',
            type: 'table',
            tableHeaders: ['Service', 'Provider (Int/Ext)', 'Coverage (Sites/Workers)', 'Confidentiality Measures', 'Evidence/ID'],
            tableRows: [
                ['', '', '', '', ''],
                ['', '', '', '', ''],
                ['', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-403-4': [
        { id: 'gri-403-4-q1', question: 'What formal mechanisms exist for worker participation/consultation (joint OHS committees, toolbox talks, safety reps)? Frequency and coverage?', type: 'table', tableHeaders: ['Country/Site', 'Body Type (Joint OHS Committee/Safety Rep/Other)', 'Coverage of Workforce (%)', 'Meeting Frequency', 'Minutes/ID'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-403-4-q2', question: 'How are OHS issues communicated (languages, literacy considerations, signage, digital tools)?', type: 'text', answer: '' }
    ],

    'gri-403-5': [
        {
            id: 'gri-403-5-q1',
            question: 'Worker training on OHS:',
            type: 'table',
            tableHeaders: ['Program', 'Audience', 'Mandatory (Y/N)', 'Completions (#)', 'Hours Delivered', 'Evidence (LMS ID)'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-403-6': [
        { id: 'gri-403-6-q1', question: 'What programs promote worker health (e.g., vaccination, mental health/EAP, ergonomics, fatigue, substance abuse, wellness)?', type: 'table', tableHeaders: ['Program', 'Availability (Sites/Workers)', 'Participation (%)', 'Outcomes/Indicators', 'Notes'], tableRows: [['', '', '', '', '']], answer: [] }
    ],

    'gri-403-7': [
        {
            id: 'gri-403-7-q1',
            question: 'Prevention & mitigation of OHS impacts linked to business relationships:',
            type: 'table',
            tableHeaders: ['Partner Type (Contractor/Supplier)', 'Pre-Qual Criteria', 'Onboarding Requirements', 'Monitoring/Audit', 'Consequence Management'],
            tableRows: [
                ['', '', '', '', ''],
                ['', '', '', '', ''],
                ['', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-403-10': [
        {
            id: 'gri-403-10-q1',
            question: 'Work-related ill health outcomes:',
            type: 'table',
            tableHeaders: ['Metric (Employees)', 'Number', 'Notes'],
            tableRows: [
                ['Fatalities resulting from work-related ill health', '', ''],
                ['Recordable cases of work-related ill health', '', ''],
                ['Main types of ill health', '', ''],
                ['Primary causal agents/exposures', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-403-10-q2',
            question: 'Other workers work-related ill health outcomes:',
            type: 'table',
            tableHeaders: ['Metric (Other Workers)', 'Number', 'Notes'],
            tableRows: [
                ['Fatalities resulting from work-related ill health', '', ''],
                ['Recordable cases of work-related ill health', '', ''],
                ['Main types of ill health', '', ''],
                ['Primary causal agents/exposures', '', '']
            ],
            answer: []
        }
    ],

    // GRI 404 Additional Questions
    'gri-404-2': [
        {
            id: 'gri-404-2-q1',
            question: 'Describe key upskilling/reskilling programs (technical, digital, leadership, safety, compliance, quality, customer service, language).',
            type: 'table',
            tableHeaders: ['Program Name', 'Audience/Eligibility', 'Delivery Mode', 'Participation (# / %)', 'Hours per Learner (Avg)', 'Credential/Certification', 'Measured Outcomes (e.g., quality, productivity, promotion)', 'Evidence (LMS/ID)'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-404-2-q2',
            question: 'Describe transition assistance programs to support employees during organizational changes (redeployment, outplacement, financial planning, résumé/interview training, counseling, entrepreneurship, retirement prep).',
            type: 'table',
            tableHeaders: ['Trigger (e.g., redundancy, site closure, retirement)', 'Program Offered', 'Coverage (Who/Where)', 'Minimum Duration', 'External Providers', 'Participants (#)', 'Outcomes/Placement Rate', 'Notes'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-404-2-q3',
            question: 'Provide examples of lifelong learning support (tuition reimbursement, study leave, exam fees, apprenticeships, professional memberships).',
            type: 'text',
            answer: ''
        }
    ],

    'gri-404-3': [
        { id: 'gri-404-3-q1', question: 'Describe your performance & career development review process (frequency, cycle, eligibility, goal setting, calibration, bias mitigation, linkage to pay/promotion, development planning).', type: 'text', answer: '' },
        { id: 'gri-404-3-q2', question: 'Provide coverage by gender for employees who received a regular review during the reporting period.', type: 'table', tableHeaders: ['Gender', 'Employees Eligible (#)', 'Employees Reviewed (#)', 'Coverage (%)'], tableRows: [['Women', '', '', ''],['Men', '', '', ''],['Non-binary/Other', '', '', ''],['Undisclosed', '', '', ''],['TOTAL', '', '', '']], answer: [] },
        { id: 'gri-404-3-q3', question: 'Provide coverage by employee category for employees who received a regular review.', type: 'table', tableHeaders: ['Employee Category', 'Employees Eligible (#)', 'Employees Reviewed (#)', 'Coverage (%)'], tableRows: [['Senior Management', '', '', ''],['Middle Management', '', '', ''],['Professional', '', '', ''],['Technician/Skilled Trades', '', '', ''],['Operator/Frontline', '', '', ''],['Administrative/Support', '', '', ''],['TOTAL', '', '', '']], answer: [] },
        { id: 'gri-404-3-q4', question: 'Provide narrative context for any exclusions or low-coverage areas (e.g., new hires within probation, mid-cycle hires, acquisitions using different cycles).', type: 'text', answer: '' }
    ],

    // GRI 405 Additional Questions
    'gri-405-management': [
        {
            id: 'gri-405-mgmt-1',
            question: 'Policies, Commitments & Scope - What policies/commitments govern diversity, equal opportunity, non-discrimination, accessibility, and equal pay?',
            type: 'table',
            tableHeaders: ['Policy/Commitment', 'Scope (Global/Region/Site)', 'Applies to (FT/PT/Temp)', 'Public? (Yes/No)', 'Owner (Role)', 'Last Updated', 'Link/Doc ID'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-405-mgmt-2',
            question: 'Governance, Roles & Resources - Who is accountable for Diversity & Equal Opportunity (DEO) and pay equity?',
            type: 'table',
            tableHeaders: ['Responsibility Area', 'Executive Oversight', 'Day-to-Day Owner', 'Worker Rep/ERGs Involvement', 'Review Frequency'],
            tableRows: [
                ['DEO strategy & targets', '', '', '', ''],
                ['Inclusive hiring & promotion', '', '', '', ''],
                ['Pay equity & compensation governance', '', '', '', ''],
                ['Accessibility & accommodations', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-405-mgmt-3',
            question: 'Training & Capacity Building - What training is provided on diversity, inclusion, and equal opportunity?',
            type: 'table',
            tableHeaders: ['Program', 'Audience', 'Mandatory (Y/N)', 'Participants (#)', 'Completion Rate (%)', 'Evidence (LMS ID)'],
            tableRows: [
                ['Unconscious bias training', '', '', '', '', ''],
                ['Inclusive leadership', '', '', '', '', ''],
                ['Accessible workplace', '', '', '', '', ''],
                ['Pay equity calibration', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-405-mgmt-4',
            question: 'Objectives, Targets & Monitoring - List your DEO targets and current status:',
            type: 'table',
            tableHeaders: ['Topic', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Owner', 'Status (On Track/At Risk)'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-405-2': [
        { id: 'gri-405-2-q0', question: 'State your methodology and inclusions for (a) basic salary and (b) remuneration.', type: 'table', tableHeaders: ['Component', 'Included Items', 'Excluded Items', 'Notes (data source/calculation)'], tableRows: [['Basic salary', '', '', ''],['Remuneration', '', '', '']], answer: [] },
        { id: 'gri-405-2-q1', question: 'Provide the ratio of basic salary (women:men) by employee category and significant location(s).', type: 'table', tableHeaders: ['Location (Significant)', 'Employee Category', 'Avg Basic Salary – Women', 'Avg Basic Salary – Men', 'Ratio (Women:Men)'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-405-2-q2', question: 'Provide the ratio of remuneration (women:men) by employee category and significant location(s).', type: 'table', tableHeaders: ['Location (Significant)', 'Employee Category', 'Avg Remuneration – Women', 'Avg Remuneration – Men', 'Ratio (Women:Men)'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-405-2-q3', question: 'Provide supporting pay-equity diagnostics used internally (e.g., like-for-like analyses controlling for role, level, tenure).', type: 'table', tableHeaders: ['Scope/Model', 'Controls Used (e.g., role, level)', 'Population Size', 'Median Gap (%)', 'Action Taken'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-405-2-q4', question: 'Explain drivers of gaps (if any) and remediation actions.', type: 'text', answer: '' }
    ],

    // GRI 202 Questions (Market Presence 2016) - Comprehensive Management Approach
    'gri-202-management': [
        { id: 'gri-202-mgmt-1', question: 'List policies/commitments related to market presence (e.g., pay policy, local hiring, living wage policy, fair compensation, non-discrimination in pay, collective bargaining). Provide links or document titles.', type: 'text', answer: '' },
        { id: 'gri-202-mgmt-2', question: 'Who is accountable for this topic? (Board/committee, executives, HR/Compensation, plant/site leaders.) How often is performance reviewed?', type: 'table', tableHeaders: ['Function/Committee', 'Responsibilities (oversight/implementation)', 'Review Frequency', 'Escalation/Reporting Line'], tableRows: [['', '', '', ''],['', '', '', ''],['', '', '', '']], answer: [] },
        { id: 'gri-202-mgmt-3', question: 'State targets for entry-level pay positioning, living wage coverage, local hiring targets for senior management, timeline and KPIs.', type: 'table', tableHeaders: ['Objective', 'KPI & Unit', 'Target (FY)', 'Baseline (Year/Value)', 'Status (On/Behind)'], tableRows: [['', '', '', '', ''],['', '', '', '', ''],['', '', '', '', '']], answer: [] },
        { id: 'gri-202-mgmt-4', question: 'Describe processes to set/benchmark wages and to identify "local" candidates for senior roles (e.g., salary benchmarking, job evaluation, pay equity reviews, relocation policies, succession planning).', type: 'text', answer: '' },
        { id: 'gri-202-mgmt-5', question: 'How do you engage employees, unions, and communities on pay/hiring topics? What grievance channels exist? How are issues remediated?', type: 'text', answer: '' },
        { id: 'gri-202-mgmt-6', question: 'Methods, frequency and indicators used to evaluate the effectiveness of policies/practices (internal audit, HR analytics, external benchmarks).', type: 'text', answer: '' }
    ],

    'gri-202-1': [
        {
            id: 'gri-202-1-q1',
            question: 'List of significant locations of operation. Provide the list used for 202-1 and 202-2 reporting.',
            type: 'table',
            tableHeaders: ['Location/Site', 'City/Region', 'Country', 'Employee Headcount (approx.)', 'Included in Scope (Yes/No)'],
            tableRows: [
                ['', '', '', '', ''],
                ['', '', '', '', ''],
                ['', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-202-1-q2',
            question: 'Entry-level roles covered. List entry-level job families/grades included and any exclusions (e.g., seasonal/temporary/contractors).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-202-1-q3',
            question: 'Local minimum wage basis. Identify the authority and the effective date for the local minimum wage used at each location.',
            type: 'table',
            tableHeaders: ['Location/Site', 'Minimum Wage (Currency & Period)', 'Source/Authority', 'Effective Date'],
            tableRows: [
                ['', '', '', ''],
                ['', '', '', ''],
                ['', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-202-1-q4',
            question: 'Standard entry-level wage by gender (per location). Report basic entry-level wage by gender.',
            type: 'table',
            tableHeaders: ['Location/Site', 'Period (FY)', 'Entry-Level Wage – Women (Currency)', 'Entry-Level Wage – Men (Currency)', 'Local Minimum Wage (Currency)', 'Ratio Women: Local Min', 'Ratio Men: Local Min', 'Notes/Assumptions'],
            tableRows: [
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-202-1-q5',
            question: 'Company-wide summary (optional but recommended). Provide aggregated ratios across all significant locations (weighted by headcount at entry level).',
            type: 'table',
            tableHeaders: ['Period (FY)', 'Weighted Avg Ratio – Women : Local Min', 'Weighted Avg Ratio – Men : Local Min', 'Coverage of Employees in Scope (%)'],
            tableRows: [
                ['', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-202-1-q6',
            question: 'Coverage & scope clarifications. Are temporary employees, part-time employees, and on-site contractors included? Explain scope and any material exclusions.',
            type: 'table',
            tableHeaders: ['Location/Site', 'Category (Permanent/Temporary/Part-time/Contractor)', 'Included in 202-1? (Yes/No)', 'Notes'],
            tableRows: [
                ['', '', '', ''],
                ['', '', '', ''],
                ['', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-202-1-q7',
            question: 'Do you apply a living wage approach? If yes, describe the methodology and current coverage (% of employees at or above living wage).',
            type: 'text',
            answer: ''
        }
    ],

    'gri-202-2': [
        {
            id: 'gri-202-2-q1',
            question: 'Definitions confirmation. Restate your working definitions for "senior management" and "local community" used in this disclosure.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-202-2-q2',
            question: 'Senior management composition (current). Provide numbers and proportions by location.',
            type: 'table',
            tableHeaders: ['Location/Site', 'Total Senior Management (Headcount)', 'Senior Management from Local Community (Headcount)', 'Proportion from Local Community (%)', 'Definition Applied (Local)', 'Notes'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-202-2-q3',
            question: 'Senior management hires during the reporting period (optional). Provide visibility on new senior-level hires and whether they were local.',
            type: 'table',
            tableHeaders: ['Location/Site', 'New Senior-Level Hires (Count)', 'Local Community Hires (Count)', '% Local Among New Hires', 'Key Roles/Functions', 'Notes'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-202-2-q4',
            question: 'Practices supporting local representation. Describe practices to attract, develop and promote local talent into senior roles (e.g., succession planning, leadership programs, relocation policy thresholds, community outreach, university partnerships).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-202-2-q5',
            question: 'Constraints & actions. Explain any constraints (skill shortages, regulatory constraints, remote sites) and actions planned to improve local representation in senior management.',
            type: 'text',
            answer: ''
        }
    ],

    // GRI 203 Questions
    'gri-203-management': [
        { id: 'gri-203-mgmt-1', question: 'What policies/commitments guide your work on indirect economic impacts (e.g., community investment, local economic development, impact management)?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-2', question: 'Who is responsible for oversight and implementation (board/committee/executive/functions)? How often is performance reviewed?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-3', question: 'What objectives, targets and KPIs are in place?', type: 'table', tableHeaders: ['Objective', 'KPI & Unit', 'Target (FY)', 'Baseline (Year/Value)', 'Status (On/Behind)'], tableRows: [['', '', '', '', ''],['', '', '', '', ''],['', '', '', '', '']], answer: [] },
        { id: 'gri-203-mgmt-4', question: 'What processes are used to identify needs, select projects, and manage impacts (e.g., needs assessments, due diligence, partner selection, risk screening)?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-5', question: 'How do you engage stakeholders (communities, authorities, NGOs, suppliers) on this topic?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-6', question: 'What grievance and remediation mechanisms exist, and how are issues tracked to closure?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-7', question: 'How do you monitor and evaluate effectiveness (methods, frequency, indicators, responsibilities)?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-8', question: 'What were the latest evaluation findings and improvement actions?', type: 'table', tableHeaders: ['Period', 'Method (audit/review/assessment)', 'Key Findings', 'Improvement Actions', 'Completion Date'], tableRows: [['', '', '', '', ''],['', '', '', '', ''],['', '', '', '', '']], answer: [] }
    ],

    'gri-203-1': [
        { id: 'gri-203-1-q1', question: 'List infrastructure projects and services supported during the reporting period.', type: 'table', tableHeaders: ['ID', 'Project/Service Name', 'Location (City/Country)', 'Type (Infrastructure/Service)', 'Description & Purpose', 'Community Need Addressed', 'Primary Beneficiaries (No./Group)', 'Investment Type (CAPEX/OPEX/In-kind/Pro-bono)', 'Amount (Currency)', 'Start–End (Dates)', 'Partners/Implementers', 'Implementation Status (Planned/Ongoing/Completed)'], tableRows: [['', '', '', '', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-203-1-q2', question: 'Provide a category breakdown.', type: 'table', tableHeaders: ['ID', 'Transport', 'Water/Sanitation', 'Energy/Power', 'Health', 'Education/Skills', 'Housing', 'Digital/Connectivity', 'Other (specify)'], tableRows: [['', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-203-1-q3', question: 'Report expected and/or actual outcomes and public benefits (quantitative where possible).', type: 'table', tableHeaders: ['ID', 'Output Indicators (Units)', 'Outcome Indicators (Units)', 'Baseline (Year/Value)', 'Target (FY)', 'Actual (FY)', 'Verification/Source', 'Notes/Assumptions'], tableRows: [['', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-203-1-q4', question: 'Describe the methodology and assumptions used to estimate beneficiaries and outcomes (e.g., surveys, administrative data, models).', type: 'text', answer: '' },
        { id: 'gri-203-1-q5', question: 'Outline responsibilities for operations & maintenance (O&M), handover/exit plans, and long-term sustainability of the projects.', type: 'table', tableHeaders: ['ID', 'O&M Owner', 'O&M Funding Source', 'Handover/Exit Plan'], tableRows: [['', '', '', '']], answer: [] },
        { id: 'gri-203-1-q6', question: 'If applicable, indicate alignment with public plans/programs and SDGs (list targets/indicators).', type: 'table', tableHeaders: ['ID', 'Aligned Public Plan/Program', 'Aligned SDG Targets'], tableRows: [['', '', '']], answer: [] }
    ],
    'gri-203-2': [
        { id: 'gri-203-2-q1', question: 'Identify significant indirect economic impacts resulting from your activities, products, services, or investments. Provide the rationale for significance.', type: 'table', tableHeaders: ['Impact Area', 'Mechanism (How impact occurs)', 'Primary Beneficiaries', 'Geographic Scope', 'Significance Rationale', 'Indicator(s) & Unit', 'Baseline', 'Result (FY)', 'Method/Model Used', 'Positive/Negative', 'Mitigation/Enhancement Actions'], tableRows: [['', '', '', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-203-2-q2', question: 'Report local procurement and supplier development contributions (if material).', type: 'table', tableHeaders: ['Region/Site', 'Spend on Local Suppliers (Currency)', '% of Total Spend', '# Local SMEs Supported', 'Supplier Training/Hours', 'Financing/Payment Support Provided', 'Notes'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-203-2-q3', question: 'Report employment effects attributable to your activities (if material).', type: 'table', tableHeaders: ['Region/Site', 'Direct Employment (FTE)', 'Estimated Indirect Jobs (FTE)', 'Estimated Induced Jobs (FTE)', 'Estimation Method (e.g., I-O multipliers)', 'Avg Wage vs Local Avg (%)', 'Notes'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-203-2-q4', question: 'Report access, affordability, and productivity effects for essential products/services (if applicable).', type: 'table', tableHeaders: ['Product/Service', 'Location/Segment', 'Access Change (e.g., coverage %)', 'Affordability Change (e.g., price vs income)', 'Time/Cost Savings (units)', 'Beneficiaries (#)', 'Method/Source'], tableRows: [['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-203-2-q5', question: 'Disclose any negative indirect economic impacts identified and the actions taken to prevent, mitigate, or remediate them.', type: 'table', tableHeaders: ['Impact Description', 'Affected Stakeholders', 'Severity/Scale', 'Action Taken', 'Outcome/Status', 'Next Steps'], tableRows: [['', '', '', '', '', '']], answer: [] },
        { id: 'gri-203-2-q6', question: 'Provide the future outlook (planned projects, expected impacts, timelines, and dependencies).', type: 'text', answer: '' }
    ],

    // GRI 205 Questions
    'gri-205-management': [
        { id: 'gri-205-mgmt-1', question: 'Does your organization have a formal anti-corruption policy?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-2', question: 'Which parts of your business operations and geographies are covered under this policy?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-3', question: 'How is the policy communicated internally (e.g., employee training, intranet, induction programs)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-4', question: 'How is the policy communicated externally (e.g., suppliers, contractors, partners)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-5', question: 'Who in your organization is accountable for anti-corruption oversight (e.g., Board, Audit Committee, Compliance function)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-6', question: 'How frequently does top management review anti-corruption risks and performance?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-7', question: 'Are there whistleblower mechanisms, ethics hotlines, or other reporting channels available?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-8', question: 'Does your organization conduct corruption risk assessments?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-9', question: 'How often are these assessments carried out (annually, bi-annually, or other)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-10', question: 'What methods or tools are used to identify corruption risks (e.g., internal audits, external assessments)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-11', question: 'Which business areas, transactions, or geographies are most exposed to corruption risks?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-12', question: 'What internal controls, monitoring mechanisms, and audits are in place to prevent corruption?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-13', question: 'How are employees, contractors, and suppliers monitored for compliance?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-14', question: 'Does the organization investigate reported corruption incidents? If so, what procedures are followed?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-15', question: 'Does the organization provide anti-corruption training to employees? What percentage of employees (by category/level) have received training in the last reporting period?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-16', question: 'Is specialized training provided to high-risk roles (e.g., procurement, sales, public relations, government liaison)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-17', question: 'How are lessons from incidents, audits, or regulatory actions incorporated into program improvements?', type: 'text', answer: '' }
    ],

    'gri-205-1': [
        { id: 'gri-205-1-q0', question: 'What percentage of total operations have been assessed for risks related to corruption?', type: 'text', answer: '' },
        { id: 'gri-205-1-q1', question: 'Operations assessed for risks related to corruption:', type: 'table', tableHeaders: ['Operation/Business Unit', 'Location', 'Assessment Conducted (Yes/No)', 'Corruption Risks Identified', 'Risk Level (High/Medium/Low)', 'Mitigation Actions'], tableRows: [['', '', '', '', '', ''],['', '', '', '', '', ''],['', '', '', '', '', '']], answer: [] },
        { id: 'gri-205-1-q2', question: 'Please describe the methodology and scope of these assessments.', type: 'text', answer: '' },
        { id: 'gri-205-1-q3', question: 'Which regions, subsidiaries, or departments were found to be at higher risk?', type: 'text', answer: '' }
    ],

    'gri-205-2': [
        { id: 'gri-205-2-q0', question: 'How many employees have been informed about the organization’s anti-corruption policies and procedures?', type: 'text', answer: '' },
        { id: 'gri-205-2-q1', question: 'Communication and training about anti-corruption policies and procedures:', type: 'table', tableHeaders: ['Stakeholder Group', 'Total Number', 'Number Communicated To', 'Training Provided (Yes/No)', 'Training Hours', 'Percentage Covered (%)'], tableRows: [['Board members', '', '', '', '', ''],['Senior management', '', '', '', '', ''],['Middle management', '', '', '', '', ''],['Employees', '', '', '', '', ''],['Business partners', '', '', '', '', '']], answer: [] },
        { id: 'gri-205-2-q2', question: 'What proportion of governance body members, employees, and business partners received anti-corruption training?', type: 'text', answer: '' },
        { id: 'gri-205-2-q3', question: 'How are suppliers, contractors, and third parties informed about anti-corruption expectations?', type: 'text', answer: '' },
        { id: 'gri-205-2-q4', question: 'Are there records of training completion and monitoring of training effectiveness?', type: 'text', answer: '' }
    ],

    'gri-205-3': [
        { id: 'gri-205-3-q0', question: 'Were there any confirmed incidents of corruption during the reporting period?', type: 'text', answer: '' },
        { id: 'gri-205-3-q1', question: 'Confirmed incidents of corruption and actions taken:', type: 'table', tableHeaders: ['Incident Type', 'Number of Incidents', 'Actions Taken', 'Business Partners Terminated', 'Legal Proceedings', 'Status'], tableRows: [['Confirmed incidents', '', '', '', '', ''],['', '', '', '', '', ''],['', '', '', '', '', '']], answer: [] },
        { id: 'gri-205-3-q2', question: 'If yes, how many incidents were reported and investigated?', type: 'text', answer: '' },
        { id: 'gri-205-3-q3', question: 'What disciplinary actions were taken (e.g., employee dismissal, contract termination)?', type: 'text', answer: '' },
        { id: 'gri-205-3-q4', question: 'Were any public legal cases regarding corruption brought against the organization or employees?', type: 'text', answer: '' },
        { id: 'gri-205-3-q5', question: 'What measures were implemented to prevent recurrence?', type: 'text', answer: '' }
    ],

    // GRI 206 Questions (Anti-competitive Behavior) - MISSING INDICATOR
    'gri-206-management': [
        { id: 'gri-206-mgmt-1', question: 'Does the organization have a formal Anti-Competitive Behaviour / Competition Law Policy? Provide approval date and version.', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-2', question: 'Who has overall accountability and operational responsibility for competition-law compliance?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-3', question: 'How does the organization identify and assess risks of anti-competitive behaviour?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-4', question: 'What preventive controls and procedures are in place to avoid anti-competitive behaviour?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-5', question: 'What detection and monitoring mechanisms are used (audits, communication monitoring, transaction reviews, etc.)?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-6', question: 'What KPIs or performance indicators are tracked for competition law compliance?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-7', question: 'What training programmes are in place on competition law? Provide details on scope, frequency, and completion rates.', type: 'table', tableHeaders: ['Training Program', 'Scope', 'Frequency', 'Completion Rate (%)', 'Evidence'], tableRows: [['', '', '', '', ''],['', '', '', '', ''],['', '', '', '', '']], answer: [] },
        { id: 'gri-206-mgmt-8', question: 'How is awareness about anti-competitive risks communicated internally?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-9', question: 'How are distributors, agents, partners, or joint ventures assessed for competition-related risks?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-10', question: 'What contractual safeguards are included to address anti-competitive behaviour risks?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-11', question: 'What mechanisms are available for employees and stakeholders to report suspected anti-competitive behaviour?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-12', question: 'How are suspected incidents investigated and what disciplinary or remedial actions are taken?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-13', question: 'How are competition law issues addressed in mergers, acquisitions, or strategic transactions?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-14', question: 'What is the process for engaging or cooperating with competition authorities?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-15', question: 'How are records relevant to competition compliance maintained and retained?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-16', question: 'How is the competition compliance programme integrated with other compliance programmes (e.g., anti-corruption, procurement)?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-17', question: 'How are lessons learned from incidents, audits, or regulatory actions incorporated into programme improvements?', type: 'text', answer: '' }
    ],

    'gri-206-1': [
        { id: 'gri-206-1-q1', question: 'Legal actions for anti-competitive behaviour, anti-trust, and monopoly practices:', type: 'table', tableHeaders: ['Jurisdiction', 'Case Ref./Name', 'Parties involved', 'Start Date', 'Status', 'Allegation Summary', 'Legal basis/statute', 'Outcome / Decision', 'Penalty (Local)', 'Penalty (USD)', 'Remediation / Corrective Action', 'Evidence Attached'], tableRows: [['', '', '', '', '', '', '', '', '', '', '', ''],['', '', '', '', '', '', '', '', '', '', '', ''],['', '', '', '', '', '', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-206-1-q2', question: 'What were the financial impacts (fines, settlements, provisions) during the reporting period?', type: 'text', answer: '' },
        { id: 'gri-206-1-q3', question: 'Did the organization seek leniency, immunity, or cooperation agreements with regulators? Provide details.', type: 'text', answer: '' },
        { id: 'gri-206-1-q4', question: 'Were there ongoing investigations (not yet legal actions) during the reporting period? Provide brief details.', type: 'text', answer: '' },
        { id: 'gri-206-1-q5', question: 'If no legal actions occurred, provide an attestation from the Head of Legal/Compliance confirming this.', type: 'text', answer: '' }
    ],

    // GRI 207 Questions (Tax) - MISSING INDICATOR
    'gri-207-management': [
        { id: 'gri-207-mgmt-1', question: 'Does the organization have a formal Tax Policy / Tax Strategy? Provide title, approval authority, approval date, version and the scope (group, subsidiaries, JVs).', type: 'table', tableHeaders: ['Policy/Strategy Name', 'Approval Authority', 'Approval Date', 'Version', 'Scope (group, subsidiaries, JVs)'], tableRows: [['', '', '', '', '']], answer: [] },
        { id: 'gri-207-mgmt-2', question: 'Does the Tax Policy state the organisation’s position on complying with the letter and the spirit of the law? Provide wording or summary.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-3', question: 'Does the Tax Policy include positions on: tax planning, use of tax incentives, use of tax havens/low-tax jurisdictions, transfer pricing, and profit allocation? Provide specifics.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-4', question: 'Are there any publicly-stated tax principles (e.g., commitment to responsible tax, alignment with SDGs, contribution to public finances)? Provide text and reference.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-5', question: 'Which governance body has ultimate oversight of tax strategy (Board, Audit Committee, Risk Committee)? Provide committee TOR or minute reference.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-6', question: 'Who is accountable for tax at the executive level (e.g., CFO, Head of Tax, Chief Legal Officer)? Provide role description and escalation lines.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-7', question: 'How often is tax strategy and material tax risk reported to the highest governance body? Provide sample report date(s).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-8', question: 'Describe the tax governance, control and risk management framework (how tax risks are identified, evaluated, managed and monitored).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-9', question: 'Is there a tax risk register or tax risk heatmap? If yes, attach latest extract and describe methodology for materiality and likelihood.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-10', question: 'How are significant or uncertain tax positions identified and accounted for (tax provisioning policy and judgement process)?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-11', question: 'Describe the processes for tax compliance (corporate income tax, VAT/GST, payroll withholding, indirect taxes) and who owns each compliance area.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-12', question: 'How does the organisation ensure consistent tax accounting across jurisdictions (policies, chart of accounts mapping, tax provision procedures)?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-13', question: 'What systems and tools are used to collect tax-relevant data (ERP, tax engines, country packs)? Provide example data flow for a quarterly tax provision.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-14', question: 'Describe the process to identify tax jurisdictions and to collect country-level data required for country-by-country reporting (entities in consolidated accounts, permanent establishments, dormant entities).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-15', question: 'What reconciliations and controls exist between consolidated financials and country data (reconciliation owner, frequency, exception handling)?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-16', question: 'Describe how the organisation engages with tax authorities (proactive cooperation, APAs, rulings, advance pricing arrangements, voluntary disclosures). Provide examples.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-17', question: 'How are tax controversies and disputes managed (internal owner, use of external counsel, escalation, remedial/settlement principles)? Provide counts of ongoing / concluded disputes in the reporting period.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-18', question: 'How is tax risk considered in M&A and major transactions (due diligence checklist items, pre-transaction tax opinion, post-deal integration controls)?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-19', question: 'How are third-party arrangements (agents, distributors, financing counterparties) assessed for tax risk?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-20', question: 'How does the organisation identify and collect stakeholder views on tax (investors, government, civil society)? Describe processes to consider and respond to tax-related stakeholder concerns.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-21', question: 'Is there a transparent public position or engagement policy for tax advocacy and lobbying? Provide policy or examples.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-22', question: 'Describe tax-related training (audience, frequency, compulsory modules for finance/sales/procurement). Provide completion rates.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-23', question: 'Are tax objectives built into performance indicators or incentives for relevant staff? Describe.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-24', question: 'What internal and external assurance is performed over tax disclosures and country-by-country data? Provide assurance scope and opinion (if any).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-25', question: 'What KPIs are used to measure the effectiveness of the tax function (e.g., # of tax audits, tax paid / effective tax rate, material uncertain tax positions, % of country packs reconciled)? Provide targets and latest values.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-26', question: 'How are lessons from audits, disputes and stakeholder feedback tracked and implemented?', type: 'text', answer: '' }
    ],

    'gri-207-1': [
        { id: 'gri-207-1-q1', question: 'Provide a narrative description of the organisation\'s approach to tax. Address objectives, alignment with business strategy, risk appetite, practices avoided, and balancing stakeholder expectations with lawful planning.', type: 'text', answer: '' },
        { id: 'gri-207-1-q2', question: 'Attach the Tax Policy or Tax Strategy document and provide the sign-off (who approved it).', type: 'text', answer: '' }
    ],

    'gri-207-2': [
        { id: 'gri-207-2-q1', question: 'Provide a description of the tax governance and control framework, covering: accountable governance body or executive, embedding across the organization, risk identification/management/monitoring, evaluation of compliance, and reporting mechanisms.', type: 'text', answer: '' },
        { id: 'gri-207-2-q2', question: 'Provide a summary of assurance performed on tax governance/controls (internal audit, external assurance) and reference any assurance opinions.', type: 'text', answer: '' }
    ],

    'gri-207-3': [
        {
            id: 'gri-207-3-q1',
            question: 'Describe the organisation\'s process for identifying and collecting stakeholder views on tax.',
            type: 'text',
            answer: ''
        }
    ],

    'gri-207-4': [
        { id: 'gri-207-4-q1', question: 'Country-by-Country Reporting (public CbCR):', type: 'table', tableHeaders: ['Tax jurisdiction (country)', 'Constituent entities (names)', 'Main business activity in jurisdiction', 'Total revenue (local)', 'Revenue — related-party (local)', 'Revenue — third-party (local)', 'Profit / (loss) before tax (local)', 'Income tax paid (cash) (local)', 'Income tax accrued / (charge) (local)', 'Stated capital (local)', 'Accumulated earnings / retained earnings (local)', 'Number of employees', 'Tangible assets (local)', 'Balance of intra-company debt (local)', 'Basis for interest rate on intra-company debt', 'Significant uncertain tax positions (brief)', 'Taxes withheld & paid on behalf of employees (local)', 'Taxes collected from customers (local)', 'Industry-related & other payments to governments (local)', 'Notes / Reconciliations / Attachments'], tableRows: [['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']], answer: [] }
    ],

    'gri-401-management': [
        { id: 'gri-401-mgmt-1', question: 'What employment-related policies and commitments does your organization have (e.g., fair recruitment, equal opportunity, working hours, parental leave, probation, apprenticeships/internships)?', type: 'table', tableHeaders: ['Policy/Commitment', 'Scope (Global/Region/Site)', 'Applies to (FT/PT/Temp/Contractor)', 'Public? (Yes/No)', 'Owner (Role)', 'Last Updated', 'Link / Document ID'], tableRows: [['', '', '', '', '', '', ''],['', '', '', '', '', '', ''],['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-401-mgmt-2', question: 'How are these policies communicated to employees (e.g., onboarding, handbook, intranet)? In which languages?', type: 'text', answer: '' },
        { id: 'gri-401-mgmt-3', question: 'Are these policies aligned with all local labor laws (minimum wage, hours, overtime, leave entitlements)?', type: 'text', answer: '' },
        { id: 'gri-401-mgmt-4', question: 'Who is responsible for managing employment-related practices (e.g., workforce planning, onboarding, benefits, turnover, parental leave)?', type: 'table', tableHeaders: ['Responsibility Area', 'Executive Oversight', 'Day-to-Day Owner', 'Supporting Functions', 'Frequency of Review'], tableRows: [['Workforce planning', '', '', '', ''],['Onboarding', '', '', '', ''],['Benefits administration', '', '', '', ''],['Turnover management', '', '', '', ''],['Parental leave', '', '', '', '']], answer: [] },
        { id: 'gri-401-mgmt-5', question: 'What are the key risks and opportunities related to employment in your organization (e.g., high turnover, scarce skills, seasonal hiring)?', type: 'table', tableHeaders: ['Risk/Opportunity', 'Location/Unit', 'Root Cause(s)', 'Affected Workers/Segments', 'Controls in Place', 'Residual Risk (Low/Med/High)', 'Planned Actions & Timeline'], tableRows: [['', '', '', '', '', '', ''],['', '', '', '', '', '', ''],['', '', '', '', '', '', '']], answer: [] },
        { id: 'gri-401-mgmt-6', question: 'What objectives and targets has your organization set for employment-related topics (e.g., reducing turnover, improving retention, enhancing parental leave return rates)?', type: 'table', tableHeaders: ['Topic', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Resources Allocated', 'Status (On Track/At Risk)'], tableRows: [['', '', '', '', '', ''],['', '', '', '', '', ''],['', '', '', '', '', '']], answer: [] },
        { id: 'gri-401-mgmt-7', question: 'What training or support is provided to managers and employees on employment-related topics (e.g., inclusive hiring, HR systems, leave administration)?', type: 'table', tableHeaders: ['Training Program', 'Audience', 'Mandatory (Yes/No)', 'Completion Rate (%)', 'Evidence (LMS report ID)'], tableRows: [['', '', '', '', ''],['', '', '', '', ''],['', '', '', '', '']], answer: [] },
        { id: 'gri-401-mgmt-8', question: 'What grievance or feedback mechanisms are available to employees (e.g., HRBP, hotline, union, anonymous web system)?', type: 'text', answer: '' },
        { id: 'gri-401-mgmt-9', question: 'Are these grievance mechanisms accessible to all categories of employees (FT/PT/Temp)?', type: 'text', answer: '' },
        { id: 'gri-401-mgmt-10', question: 'How many employment-related grievances were raised during the reporting period? How many were resolved?', type: 'text', answer: '' },
        { id: 'gri-401-mgmt-11', question: 'How do you monitor and evaluate the effectiveness of your employment practices?', type: 'table', tableHeaders: ['KPI', 'Definition', 'FY (Prior)', 'FY (Current)', 'Trend (↑/↓/→)', 'Corrective Actions'], tableRows: [['', '', '', '', '', ''],['', '', '', '', '', ''],['', '', '', '', '', '']], answer: [] }
    ],

    'gri-401-2': [
        {
            id: 'gri-401-2-q1',
            question: 'Please indicate the benefits provided and specify whether they are available to FT, PT, and Temp employees:',
            type: 'table',
            tableHeaders: ['Benefit', 'Available? (☐ Yes ☐ No ☐ Location-specific)', 'Waiting Period (months)', 'Full-Time Employees', 'Part-Time Employees', 'Temporary', 'Union-Covered? (☐ Yes/☐ No/☐ Mixed)', 'Notes / Exceptions / Links'],
            tableRows: [
                ['Health insurance/medical', '', '', '', '', '', '', ''],
                ['Dental/vision', '', '', '', '', '', '', ''],
                ['Life insurance', '', '', '', '', '', '', ''],
                ['Disability (short/long term)', '', '', '', '', '', '', ''],
                ['Retirement/pension plan', '', '', '', '', '', '', ''],
                ['Paid parental leave top-up', '', '', '', '', '', '', ''],
                ['Paid sick leave', '', '', '', '', '', '', ''],
                ['Paid vacation/annual leave', '', '', '', '', '', '', ''],
                ['Flexible work arrangements', '', '', '', '', '', '', ''],
                ['Childcare support (on-site/subsidy)', '', '', '', '', '', '', ''],
                ['Employee assistance program (EAP)', '', '', '', '', '', '', ''],
                ['Equity/stock options', '', '', '', '', '', '', ''],
                ['Learning & development budget', '', '', '', '', '', '', ''],
                ['Other (specify)', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        { id: 'gri-401-2-q2', question: 'Are there any variations in benefits across locations, job levels, or employee categories? Please explain.', type: 'text', answer: '' }
    ],

    'gri-401-3': [
        { id: 'gri-401-3-q0', question: 'Provide details of your parental leave policy (eligibility, duration and pay, provisions for secondary caregivers, return-to-work protections).', type: 'text', answer: '' },
        { id: 'gri-401-3-q1', question: 'Parental leave entitlements and uptake:', type: 'table', tableHeaders: ['Metric', 'Women', 'Men', 'Non-binary/Other', 'Undisclosed', 'Notes'], tableRows: [['Employees entitled to parental leave', '', '', '', '', ''],['Employees who took parental leave', '', '', '', '', ''],['Employees who returned to work after leave', '', '', '', '', '']], answer: [] },
        { id: 'gri-401-3-q2', question: 'Retention after parental leave (12 months after return):', type: 'table', tableHeaders: ['Metric (relates to employees who returned in prior period)', 'Women', 'Men', 'Non-binary/Other', 'Undisclosed', 'Notes'], tableRows: [['Employees still employed 12 months after return', '', '', '', '', '']], answer: [] },
        { id: 'gri-401-3-q3', question: 'Provide calculated rates:', type: 'table', tableHeaders: ['Rate', 'Formula', 'Result'], tableRows: [['Return-to-work rate (%)', '(Employees who returned ÷ Employees who took leave) × 100', ''],['Retention rate 12 months after return (%)', '(Employees still employed 12 months after return ÷ Employees who returned) × 100', '']], answer: [] },
        { id: 'gri-401-3-q4', question: 'What challenges, barriers, or improvements have you observed regarding parental leave?', type: 'text', answer: '' }
    ],

    'gri-401-1': [
        {
            id: 'gri-401-1-q1',
            question: 'Please provide a summary of total headcount, new hires, and exits for the reporting period:',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes', 'Notes (scope/definitions)'],
            tableRows: [
                ['Headcount at period start', '', '', ''],
                ['Headcount at period end', '', '', ''],
                ['Average headcount', '', '', ''],
                ['Total new hires', '', '', ''],
                ['Total employee exits', '', '', ''],
                ['Voluntary exits', '', '', ''],
                ['Involuntary exits', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-401-1-q2',
            question: 'Please provide a breakdown of new employee hires by gender, age group, and region:',
            type: 'table',
            tableHeaders: ['Region', 'Women', 'Men', 'Non-binary/Other', 'Undisclosed', '<30', '30-50', '>50', 'Notes'],
            tableRows: [
                ['', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-401-1-q3',
            question: 'Please provide a breakdown of employee turnover (exits) by gender, age group, and region:',
            type: 'table',
            tableHeaders: ['Region', 'Exit Type (Voluntary/Involuntary)', 'Women', 'Men', 'Non-binary/Other', 'Undisclosed', '<30', '30-50', '>50', 'Notes/Reasons'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-401-1-q4',
            question: 'Please provide calculated rates:',
            type: 'table',
            tableHeaders: ['Rate', 'Formula', 'Result'],
            tableRows: [
                ['New hire rate (%)', 'Total new hires / Average headcount × 100', ''],
                ['Employee turnover rate (%)', 'Total exits / Average headcount × 100', ''],
                ['Voluntary turnover rate (%)', 'Voluntary exits / Average headcount × 100', ''],
                ['Involuntary turnover rate (%)', 'Involuntary exits / Average headcount × 100', '']
            ],
            answer: []
        },
        { id: 'gri-401-1-q5', question: 'What are the key drivers of hiring and turnover in your organization? What initiatives are in place to address them?', type: 'text', answer: '' }
    ],

    // GRI 410 Questions (Security Practices) - MISSING INDICATOR
    'gri-410-management': [
        {
            id: 'gri-410-mgmt-1',
            question: 'What policy(ies) or public commitments govern security practices (e.g., use of force, rules of engagement, human rights, non-retaliation, interaction with communities and public authorities)?',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Scope (Global/Region/Site)', 'Applies to (Employees/Contractors/Other)', 'Public? (Y/N)', 'Owner (Role)', 'Last updated', 'Link / Doc ID'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-410-mgmt-2',
            question: 'Who is accountable for security policy and oversight? Who approves ROE/ROE-adjacent policies?',
            type: 'table',
            tableHeaders: ['Responsibility area', 'Executive oversight', 'Day-to-day owner', 'Supporting functions', 'Review cadence'],
            tableRows: [
                ['Security policy & ROE', '', '', '', ''],
                ['Vetting & recruitment of security personnel', '', '', '', ''],
                ['Contractor management & procurement', '', '', '', ''],
                ['Incident investigation & discipline', '', '', '', ''],
                ['Community relations / public authority liaison', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-410-mgmt-3',
            question: 'Do you have formal Rules of Engagement (ROE) / Use of Force (UoF) policy? Are weapons permitted for security personnel?',
            type: 'table',
            tableHeaders: ['Site / Country', 'Weapons permitted? (Y/N)', 'Types permitted (firearms/less-lethal/knives)', 'Storage & control measures', 'Conditions for use (explicit)', 'Oversight / Authorisation process'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-410-mgmt-4',
            question: 'What mandatory training is required for security personnel (human-rights, ROE, non-discrimination, gender sensitivity, crowd management, use of force, first aid)?',
            type: 'table',
            tableHeaders: ['Training program', 'Audience (employees/contractors)', 'Mandatory (Y/N)', 'Completions (#)', 'Completion rate (%)', 'Avg hours per person', 'Provider (internal/external)', 'Last delivery date'],
            tableRows: [
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-410-1': [
        {
            id: 'gri-410-1-q1',
            question: 'Percentage of security personnel who have received formal training in the organization\'s human rights policies or procedures:',
            type: 'table',
            tableHeaders: ['Region / Site', 'Security personnel — Employees (#)', 'Security personnel — Contractors (#)', 'Total security personnel (#)', 'Employees trained in org HR/ROE (#)', 'Contractors trained in org HR/ROE (#)', '% Employees trained', '% Contractors trained', 'Avg training hours — Employees', 'Avg training hours — Contractors', 'Training provider / evidence ID'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-410-1-q2',
            question: 'Provide a short summary of the human-rights/ROE training curriculum (topics, scenario drills, assessment).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-1-q3',
            question: 'Are training records auditable (LMS reports, certificates)? Provide evidence IDs.',
            type: 'text',
            answer: ''
        }
    ],
    // GRI 411 Questions (Rights of Indigenous Peoples) - MISSING INDICATOR
    'gri-411-management': [
        {
            id: 'gri-411-mgmt-1',
            question: 'What policies, codes, or public commitments does the organisation have on Indigenous peoples\' rights, land & resource rights, Free, Prior and Informed Consent (FPIC), traditional knowledge protection, cultural heritage, non-discrimination, and benefit-sharing?',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Scope (Global/Region/Site)', 'Applies to (Ops/Suppliers/Partners)', 'Public? (Y/N)', 'Owner (Role)', 'Last updated', 'Link / Doc ID'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-411-mgmt-2',
            question: 'Does the policy explicitly reference international standards (e.g., UNDRIP, ILO 169) or national legal requirements?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-3',
            question: 'Define the key terms your organisation uses for reporting: "Indigenous peoples," "traditional owners," "customary land," "FPIC," "traditional knowledge," "sacred sites," and "other workers."',
            type: 'table',
            tableHeaders: ['Term', 'Definition used (be explicit)', 'Jurisdictional variations (if any)'],
            tableRows: [
                ['Indigenous peoples', '', ''],
                ['Traditional owners / custodians', '', ''],
                ['Customary land / tenure', '', ''],
                ['FPIC', '', ''],
                ['Traditional knowledge', '', ''],
                ['Sacred / culturally sensitive sites', '', '']
            ],
            answer: []
        }
    ],

    'gri-411-1': [
        {
            id: 'gri-411-1-q1',
            question: 'Operations and suppliers at risk for violations involving rights of indigenous peoples:',
            type: 'table',
            tableHeaders: ['Operation / Site (anonymized)', 'Country / Region', 'Nature of risk (land use, cultural sites, resource access)', 'Indigenous group(s) involved', 'Actions taken (e.g., FPIC, redesign, buffer)', 'Status', 'Evidence / Doc ID'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-411-1-q2',
            question: 'Report any incidents of rights violations affecting Indigenous peoples (aggregate; no PII):',
            type: 'table',
            tableHeaders: ['Incident type', 'Reported (No.)', 'Substantiated (No.)', 'Remedial action', 'Status'],
            tableRows: [
                ['Access restriction / displacement', '', '', '', ''],
                ['Damage to cultural heritage', '', '', '', ''],
                ['Resource access loss (fishing, grazing)', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 414 Questions (Supplier Social Assessment) - MISSING INDICATOR
    'gri-414-management': [
        {
            id: 'gri-414-mgmt-1',
            question: 'Does your organization have a policy or commitment related to supplier social assessment (covering labor rights, human rights, health & safety, community impacts, etc.)?',
            type: 'table',
            tableHeaders: ['Policy / Commitment Name', 'Year Issued', 'Scope (Local / Global / Specific Regions)', 'Supplier Categories Covered'],
            tableRows: [
                ['', '', '', ''],
                ['', '', '', ''],
                ['', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-414-mgmt-2',
            question: 'Do you have a Supplier Code of Conduct or equivalent standard? Which areas are covered?',
            type: 'table',
            tableHeaders: ['Area Covered', 'Yes/No', 'Notes'],
            tableRows: [
                ['Human Rights', '', ''],
                ['Child Labor', '', ''],
                ['Forced / Compulsory Labor', '', ''],
                ['Health & Safety', '', ''],
                ['Diversity & Non-discrimination', '', ''],
                ['Community Impacts', '', ''],
                ['Other (please specify)', '', '']
            ],
            answer: []
        }
    ],

    'gri-414-1': [
        {
            id: 'gri-414-1-q1',
            question: 'New suppliers that were screened using social criteria:',
            type: 'table',
            tableHeaders: ['Total New Suppliers', '# Screened on Social Criteria', '% Screened', 'Key Criteria Used (list)'],
            tableRows: [
                ['', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-414-2': [
        {
            id: 'gri-414-2-q1',
            question: 'Negative social impacts in the supply chain and actions taken:',
            type: 'table',
            tableHeaders: ['Supplier Name / ID', 'Country / Region', 'Type of Impact (Child labor, H&S, etc.)', 'Actual / Potential', 'Severity', 'Action Taken (Audit, Corrective Plan, Termination)', 'Status (Resolved / Ongoing)'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 415 Questions (Public Policy) - MISSING INDICATOR
    'gri-415-management': [
        {
            id: 'gri-415-mgmt-1',
            question: 'Does your organization have a policy or guideline on participation in public policy (e.g., lobbying, advocacy, donations)?',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Year Issued', 'Scope (Global / Regional / Local)', 'Key Provisions (e.g., political donations ban, lobbying limits)'],
            tableRows: [
                ['', '', '', ''],
                ['', '', '', ''],
                ['', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-415-mgmt-2',
            question: 'Does your organization participate in public policy development or lobbying?',
            type: 'table',
            tableHeaders: ['Engagement Method', 'Yes/No', 'Description'],
            tableRows: [
                ['Direct lobbying of policymakers', '', ''],
                ['Participation in industry/trade associations', '', ''],
                ['Participation in multi-stakeholder initiatives', '', ''],
                ['Public consultations or hearings', '', ''],
                ['Other (please specify)', '', '']
            ],
            answer: []
        }
    ],

    'gri-415-1': [
        {
            id: 'gri-415-1-q1',
            question: 'Political contributions made during the reporting period:',
            type: 'table',
            tableHeaders: ['Recipient / Beneficiary', 'Type (Monetary / In-kind)', 'Amount Contributed (Specify Currency)', 'Country / Region', 'Purpose / Description', 'Approval Authority'],
            tableRows: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 416 Questions (Customer Health and Safety) - MISSING INDICATOR
    'gri-416-management': [
        {
            id: 'gri-416-mgmt-1',
            question: 'Do you have a formal policy covering customer health & safety (product safety, service safety, consumer protection)?',
            type: 'table',
            tableHeaders: ['Policy title', 'Version / Date', 'Scope (products/services/regions)', 'Short summary'],
            tableRows: [
                ['', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-416-mgmt-2',
            question: 'Who is accountable at executive/board level for customer health & safety?',
            type: 'table',
            tableHeaders: ['Level (Board / Exec / BU)', 'Role / Title', 'Department', 'Key responsibilities'],
            tableRows: [
                ['', '', '', ''],
                ['', '', '', ''],
                ['', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-416-1': [
        {
            id: 'gri-416-1-q1',
            question: 'Assessment of the health & safety impacts of product and service categories:',
            type: 'table',
            tableHeaders: ['Product / Service category', 'Brief description', 'Potential health & safety hazards identified', 'Assessment method(s) used', 'Date of latest assessment', 'Main mitigation measures / controls', 'Responsible team'],
            tableRows: [
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-416-2': [
        {
            id: 'gri-416-2-q1',
            question: 'Incidents of non-compliance concerning health & safety impacts of products and services:',
            type: 'table',
            tableHeaders: ['Incident ID', 'Product / Service', 'Date detected', 'Nature of non-compliance or adverse effect', 'Number of customers affected / injuries', 'Root cause (brief)', 'Corrective action taken', 'Regulator notified (Y/N)', 'Financial penalties / settlements', 'Status (Closed / Ongoing)'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 417 Questions (Marketing and Labeling) - MISSING INDICATOR
    'gri-417-management': [
        {
            id: 'gri-417-mgmt-1',
            question: 'Does your organization have policies related to product and service information, marketing, and labeling practices?',
            type: 'table',
            tableHeaders: ['Policy / Guideline', 'Year Issued', 'Coverage (Global/Regional)', 'Key Provisions (e.g., accuracy, transparency, compliance with regulations)'],
            tableRows: [
                ['', '', '', ''],
                ['', '', '', ''],
                ['', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-417-1': [
        {
            id: 'gri-417-1-q1',
            question: 'Requirements for product and service information and labeling:',
            type: 'table',
            tableHeaders: ['Type of Information', 'Required (Yes/No)', 'Mandatory by Law? (Yes/No)', 'Voluntary by Organization? (Yes/No)'],
            tableRows: [
                ['Sourcing of components/materials', '', '', ''],
                ['Content (ingredients, substances)', '', '', ''],
                ['Safe use of product/service', '', '', ''],
                ['Disposal and environmental impact', '', '', ''],
                ['Other (please specify)', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-417-2': [
        {
            id: 'gri-417-2-q1',
            question: 'Incidents of non-compliance concerning product and service information and labeling:',
            type: 'table',
            tableHeaders: ['Type of Non-compliance', 'Number of Incidents', 'Description', 'Action Taken', 'Regulatory Body Involved (if any)'],
            tableRows: [
                ['Non-compliance with laws/regulations', '', '', '', ''],
                ['Non-compliance with voluntary codes', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-417-3': [
        {
            id: 'gri-417-3-q1',
            question: 'Incidents of non-compliance concerning marketing communications:',
            type: 'table',
            tableHeaders: ['Type of Non-compliance', 'Number of Incidents', 'Description', 'Action Taken', 'Regulatory Body Involved (if any)'],
            tableRows: [
                ['Non-compliance with laws/regulations', '', '', '', ''],
                ['Non-compliance with voluntary codes', '', '', '', '']
            ],
            answer: []
        }
    ],

    // GRI 418 Questions (Customer Privacy) - MISSING INDICATOR
    'gri-418-management': [
        {
            id: 'gri-418-mgmt-1',
            question: 'Do you have a formal privacy / customer data protection policy?',
            type: 'table',
            tableHeaders: ['Policy title', 'Version / Date', 'Public (Y/N)', 'Short summary'],
            tableRows: [
                ['', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-418-mgmt-2',
            question: 'Which customer data and touchpoints are in scope of this policy?',
            type: 'table',
            tableHeaders: ['Data domain / System', 'Examples of customer data collected', 'In scope (Y/N)', 'Reason'],
            tableRows: [
                ['CRM systems', '', '', ''],
                ['E-commerce platforms', '', '', ''],
                ['Mobile apps', '', '', ''],
                ['Call centres', '', '', ''],
                ['IoT devices', '', '', ''],
                ['Marketing lists', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-418-1': [
        {
            id: 'gri-418-1-q1',
            question: 'Substantiated complaints concerning breaches of customer privacy and losses of customer data:',
            type: 'table',
            tableHeaders: ['Incident ID', 'Date detected', 'Detection channel', 'Systems / Data affected', '# customers affected (est.)', 'Nature of breach', 'Root cause (summary)', 'Actions taken', 'Notified regulator? (Y/N + date)', 'Customers notified? (Y/N + date)', 'Financial impact', 'Status (Closed / Ongoing)'],
            tableRows: [
                ['', '', '', '', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '', '', '', '']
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

// Update sector indicator in UI
function updateSectorIndicator(selectedSector) {
    const sectorIndicator = document.getElementById('sector-indicator');
    const sectorDisplay = document.getElementById('sector-display');
    
    if (selectedSector && sectorIndicator && sectorDisplay) {
        const sectorDisplayNames = {
            'general': 'General Sectors',
            'oil-gas': 'Oil and Gas Sector',
            'mining': 'Mining Sector',
            'coal': 'Coal Sector',
            'agriculture': 'Agriculture, Aquaculture and Fishing Sector',
            'sasb-consumer-goods': 'SASB Consumer Goods - Apparel, Accessories & Footwear',
            'sasb-general': 'SASB Standards'
        };
        
        const displayName = sectorDisplayNames[selectedSector] || selectedSector;
        sectorDisplay.textContent = displayName;
        sectorIndicator.style.display = 'block';
        
        // Add special styling for different sectors
        if (selectedSector === 'oil-gas') {
            sectorIndicator.style.background = '#f0fdf4';
            sectorIndicator.style.borderColor = '#22c55e';
            sectorIndicator.style.color = '#166534';
        } else if (selectedSector === 'mining') {
            sectorIndicator.style.background = '#fef3c7';
            sectorIndicator.style.borderColor = '#f59e0b';
            sectorIndicator.style.color = '#92400e';
        } else if (selectedSector === 'coal') {
            sectorIndicator.style.background = '#f1f5f9';
            sectorIndicator.style.borderColor = '#64748b';
            sectorIndicator.style.color = '#334155';
        } else if (selectedSector === 'agriculture') {
            sectorIndicator.style.background = '#f0fdf4';
            sectorIndicator.style.borderColor = '#10b981';
            sectorIndicator.style.color = '#047857';
        } else if (selectedSector === 'sasb-consumer-goods') {
            sectorIndicator.style.background = '#fef3e2';
            sectorIndicator.style.borderColor = '#f97316';
            sectorIndicator.style.color = '#c2410c';
        } else if (selectedSector === 'sasb-general') {
            sectorIndicator.style.background = '#fef3e2';
            sectorIndicator.style.borderColor = '#f97316';
            sectorIndicator.style.color = '#c2410c';
        }
    } else if (sectorIndicator) {
        sectorIndicator.style.display = 'none';
    }
}

// Generate HTML for all GRI standards
function generateGRIHTML() {
    let html = '';
    
    // Check if the selected GRI sector is oil-gas to conditionally show sector disclosures
    const selectedGriSector = localStorage.getItem('selectedGriSector');
    console.log('Selected GRI Sector:', selectedGriSector);
    
    // Update sector indicator in UI
    updateSectorIndicator(selectedGriSector);
    
    Object.entries(griStandardsData).forEach(([categoryId, categoryData]) => {
        // Skip sector disclosures if not oil-gas, mining, coal, agriculture, or SASB sectors
        if (categoryId === 'gri-sector' && selectedGriSector !== 'oil-gas' && selectedGriSector !== 'mining' && selectedGriSector !== 'coal' && selectedGriSector !== 'agriculture' && !selectedGriSector.startsWith('sasb-')) {
            console.log('Skipping sector disclosures - not oil-gas, mining, coal, agriculture, or SASB sectors');
            return;
        }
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
            // Special handling for sector disclosures - show only relevant sector
            if (categoryId === 'gri-sector') {
                // Skip oil-gas sector if other sectors are selected
                if (standardId === 'gri-oil-gas-sector' && selectedGriSector !== 'oil-gas') {
                    return;
                }
                // Skip mining sector if other sectors are selected
                if (standardId === 'gri-mining-sector' && selectedGriSector !== 'mining') {
                    return;
                }
                // Skip coal sector if other sectors are selected
                if (standardId === 'gri-coal-sector' && selectedGriSector !== 'coal') {
                    return;
                }
                // Skip agriculture sector if other sectors are selected
                if (standardId === 'gri-agriculture-sector' && selectedGriSector !== 'agriculture') {
                    return;
                }
                // Skip SASB consumer goods sector if other sectors are selected
                if (standardId === 'sasb-consumer-goods' && selectedGriSector !== 'sasb-consumer-goods') {
                    return;
                }
                // Skip SASB sectors if general SASB is selected
                if (standardId.startsWith('sasb-') && selectedGriSector === 'sasb-general') {
                    return;
                }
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
                        <div class="sector-disclosures" id="${standardId}-sector">
                `;
                
                // For sector disclosures, show all disclosures directly
                Object.entries(standardData.disclosures).forEach(([disclosureId, disclosureTitle]) => {
                    html += `
                        <div class="disclosure-type sector-disclosure" data-disclosure="${disclosureId}">
                            <span>${disclosureTitle}</span>
                        </div>
                    `;
                });
                
                html += `
                        </div>
                    </div>
                `;
            } else {
                // Regular GRI standards handling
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
                                <span>Topic management disclosures</span>
                            </div>
                            <div class="disclosure-type" data-disclosure="${standardId}-disclosures">
                                <span>Topic Disclosures</span>
                            </div>
                        </div>
                        <div class="specific-disclosures" id="${standardId}-specific">
                `;
                
                // Add specific disclosures (201-1, 201-2, etc.) - exclude management
                Object.entries(standardData.disclosures).forEach(([disclosureId, disclosureTitle]) => {
                    if (disclosureId !== 'management') {
                        // Build an unambiguous disclosure key that includes the standard context
                        const numeric = (disclosureId.match(/^\d{3}-(\d+)/) || [])[1];
                        let disclosureKey = disclosureId;
                        if (numeric) {
                            if (standardId === 'gri-306-old') {
                                disclosureKey = `gri-306-old-${numeric}`;
                            } else {
                                disclosureKey = `gri-${disclosureId}`;
                            }
                        }
                        html += `
                            <div class="specific-disclosure" data-disclosure="${disclosureKey}">
                                <span>${disclosureId}: ${disclosureTitle}</span>
                            </div>
                        `;
                    }
                });
                
                html += `
                        </div>
                    </div>
                `;
            }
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
        'gri-400': '<path d="M17 21V19a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="2"/><path d="M23 21V19a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="2"/>',
        'gri-sector': '<path d="M19 7H15V3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v4H5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4h4a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1z" stroke="currentColor" stroke-width="2" fill="none"/>'
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">${icons[categoryId]}</svg>`;
}

function getStandardIcon(categoryId) {
    const icons = {
        'gri-200': '<path d="M12 2L15.09 8.26L22 9L17 14L18.18 21L12 17.77L5.82 21L7 14L2 9L8.91 8.26L12 2Z" fill="currentColor"/>',
        'gri-300': '<path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L6.66 19.7C7.14 19.87 7.64 20 8 20C19 20 22 3 22 3C21 5 14 5.25 9 6.25C4 7.25 2 11.5 2 13.5C2 15.5 3.75 17.25 3.75 17.25C7.5 15 9 16 9 16Z" fill="currentColor"/>',
        'gri-400': '<path d="M17 21V19a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="currentColor"/><circle cx="9" cy="7" r="4" fill="currentColor"/>',
        'gri-sector': '<path d="M19 7H15V3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v4H5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4h4a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1z" fill="currentColor"/>'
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
    console.log('Loading questions for:', disclosureId);
    currentDisclosure = disclosureId;
    
    // Handle different disclosure ID formats
    let questions = griQuestionsDB[disclosureId] || [];
    
    // If user clicked raw number like "306-1" build fully qualified key
    if (questions.length === 0 && disclosureId.match(/^\d{3}-\d+$/)) {
        const std = disclosureId.substring(0, 3);
        let fq = `gri-${disclosureId}`;
        if (std === '306') {
            // Try both 2020 and 2016 legacy keys
            fq = `gri-${disclosureId}`;
            questions = griQuestionsDB[fq] || [];
            if (questions.length === 0) {
                const numeric = disclosureId.split('-')[1];
                fq = `gri-306-old-${numeric}`;
                questions = griQuestionsDB[fq] || [];
            }
        } else {
            questions = griQuestionsDB[fq] || [];
        }
        console.log('Resolved disclosure alias:', disclosureId, '→', fq, 'Found:', questions.length);
    }
    
    currentQuestions = questions;
    console.log('Found questions:', currentQuestions.length);
    console.log('Questions:', currentQuestions);
    
    // Update title
    const standardName = getStandardDisplayName(disclosureId);
    currentStandardTitle.textContent = standardName;
    
    // For Topic disclosures, keep right panel blank until a specific disclosure is chosen
    if (disclosureId.endsWith('-disclosures')) {
        questionsContainer.innerHTML = '';
        actionButtons.style.display = 'none';
        return;
    }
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
        const type = standardMatch[2] === 'management' ? 'Topic management disclosures' : 'Topic Disclosures';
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
    console.log('Displaying questions. Current disclosure:', currentDisclosure);
    console.log('Questions to display:', currentQuestions);
    
    if (currentQuestions.length === 0) {
        console.log('No questions found for:', currentDisclosure);
        console.log('Available question keys:', Object.keys(griQuestionsDB));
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
                <p>Questions for this disclosure are being prepared. Disclosure ID: ${currentDisclosure}</p>
                <p>Please check back later or add custom questions using the "Add Question" button.</p>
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

    // Insert toolbar
    const toolbarHTML = `
        <div class="questions-toolbar">
            <button class="control-btn add-custom-btn" id="toolbar-add-question">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                Add Question
            </button>
            
            <button class="control-btn save-btn" id="toolbar-save-answers">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Save
            </button>
        </div>
    `;
    questionsContainer.insertAdjacentHTML('afterbegin', toolbarHTML);

    currentQuestions.forEach((questionData, index) => {
        const questionElement = createQuestionElement(questionData, index);
        questionsContainer.appendChild(questionElement);
    });

    // Toolbar listeners
    const tbAdd = document.getElementById('toolbar-add-question');
    const tbSave = document.getElementById('toolbar-save-answers');
    if (tbAdd) tbAdd.addEventListener('click', addCustomQuestion);
    if (tbSave) tbSave.addEventListener('click', saveAnswers);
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
        <div class="table-actions">
            <button class="control-btn add-row">Add Row</button>
            <button class="control-btn add-col">Add Column</button>
        </div>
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
        <div class="table-notes-container">
            <label>Additional information</label>
            <textarea class="table-notes" rows="3" placeholder="Add any clarifications or methodology notes here..."></textarea>
        </div>
    `;
    
    return tableHTML;
}

function setupQuestionEventListeners(questionElement, questionData) {
    const editBtn = questionElement.querySelector('.edit-btn');
    const notRelevantBtn = questionElement.querySelector('.not-relevant-btn');
    const questionText = questionElement.querySelector('.question-text');
    const answerInput = questionElement.querySelector('.answer-input');
    const tableInputs = questionElement.querySelectorAll('.table-input');
    const addRowBtn = questionElement.querySelector('.add-row');
    const addColBtn = questionElement.querySelector('.add-col');
    const tableNotes = questionElement.querySelector('.table-notes');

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
    const bindTableInput = (input) => {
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
    };
    tableInputs.forEach(inp => bindTableInput(inp));

    // Table notes save
    if (tableNotes) {
        tableNotes.addEventListener('input', debounce(() => {
            answersData[`${questionData.id}__notes`] = tableNotes.value;
            saveAnswersToStorage();
        }, 500));
    }

    // Add Row/Column handlers
    if (addRowBtn) {
        addRowBtn.addEventListener('click', () => {
            const tbody = questionElement.querySelector('table.data-table tbody');
            const headers = questionData.tableHeaders || [];
            const tr = document.createElement('tr');
            for (let i = 0; i < headers.length; i++) {
                const td = document.createElement('td');
                td.innerHTML = `<input type="text" class="table-input" data-row="${tbody.rows.length}" data-col="${i}" value="" placeholder="Enter ${headers[i]?.toLowerCase() || 'value'}">`;
                tr.appendChild(td);
            }
            tbody.appendChild(tr);
            tr.querySelectorAll('input.table-input').forEach(inp => bindTableInput(inp));
        });
    }
    if (addColBtn) {
        addColBtn.addEventListener('click', () => {
            const table = questionElement.querySelector('table.data-table');
            const theadRow = table.querySelector('thead tr');
            const currentCols = theadRow.children.length;
            const newHeader = `Column ${currentCols + 1}`;
            const th = document.createElement('th');
            th.textContent = newHeader;
            theadRow.appendChild(th);
            if (!questionData.tableHeaders) questionData.tableHeaders = [];
            questionData.tableHeaders.push(newHeader);
            const rows = table.querySelectorAll('tbody tr');
            rows.forEach((row, rIdx) => {
                const td = document.createElement('td');
                td.innerHTML = `<input type="text" class="table-input" data-row="${rIdx}" data-col="${currentCols}" value="" placeholder="Enter ${newHeader.toLowerCase()}">`;
                row.appendChild(td);
                bindTableInput(td.querySelector('input.table-input'));
            });
        });
    }
}

function saveAnswersToStorage() {
    localStorage.setItem('griAnswers', JSON.stringify(answersData));
}

function saveAnswers() {
    localStorage.setItem('griAnswers', JSON.stringify(answersData));
    showSaveConfirmation();
}
// Import modal for pasting the General Sector questionnaire text
// Import removed as per requirement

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
    seedGeneralSectorQuestionsIfNeeded();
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
    
    // Auto-select SASB Consumer Goods sector if SASB framework is selected
    const selectedFrameworks = JSON.parse(localStorage.getItem('selectedFrameworks') || '[]');
    if (selectedFrameworks.includes('sasb')) {
        localStorage.setItem('selectedGriSector', 'sasb-consumer-goods');
        console.log('Auto-selected SASB Consumer Goods sector');
    }
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', initializeApp);

// Seed built-in General Sector questionnaire (no import UI). Excludes GRI 2 and GRI 100 series
function seedGeneralSectorQuestionsIfNeeded() {
    try {
        const REQUIRED_VERSION = '6';
        const currentVersion = localStorage.getItem('generalSectorSeedVersion');
        if (currentVersion === REQUIRED_VERSION) return;
        seedBuiltInQuestions();
        localStorage.setItem('generalSectorSeedVersion', REQUIRED_VERSION);
    } catch (e) {
        console.error('Seeding failed:', e);
    }
}

function seedBuiltInQuestions() {
    // Clear any existing seeded data
    griQuestionsDB = {};
    
    // GRI 201: Economic Performance 2016
    griQuestionsDB['gri-201-management'] = [
        { id: 'gri-201-mgmt-1', question: 'Please describe the organization\'s policies and strategies related to economic performance.', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-2', question: 'How do these policies integrate with overall business strategy?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-3', question: 'Who is responsible for economic performance at the highest governance level?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-4', question: 'How is oversight of financial and economic risks conducted?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-5', question: 'What actions or programs has the organization undertaken to ensure economic sustainability and resilience (e.g., cost management, investments, diversification, sustainability integration)?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-6', question: 'What monitoring mechanisms (KPIs, dashboards, reporting systems) are in place to track economic performance?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-7', question: 'How frequently are results reviewed and by whom?', type: 'text', answer: '' },
        { id: 'gri-201-mgmt-8', question: 'How does the organization engage with stakeholders (e.g., investors, employees, regulators, communities) regarding its economic performance and impacts?', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-201-1'] = [
        { 
            id: 'gri-201-1-t1', 
            question: 'Economic Value Generated- Please provide the following information for the reporting period:', 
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
            id: 'gri-201-1-t2', 
            question: 'Economic Value Distributed- Please provide the following information for the reporting period:', 
            type: 'table', 
            tableHeaders: ['Component', 'Amount (Currency)', 'Notes/Comments'],
            tableRows: [
                ['Operating costs', '', ''],
                ['Employee wages and benefits', '', ''],
                ['Payments to providers of capital (e.g., dividends, interest)', '', ''],
                ['Payments to government (taxes, duties)', '', ''],
                ['Community investments', '', ''],
                ['Total economic value distributed', '', '']
            ],
            answer: []
        },
        { id: 'gri-201-1-q3', question: 'Please explain how retained value is reinvested or allocated.', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-201-2'] = [
        { id: 'gri-201-2-q1', question: 'What are the significant financial risks the organization faces due to climate change (e.g., physical risks, transition risks, regulatory changes)?', type: 'text', answer: '' },
        { id: 'gri-201-2-q2', question: 'What is the estimated financial impact of these risks?', type: 'text', answer: '' },
        { id: 'gri-201-2-q3', question: 'What climate-related opportunities does the organization expect (e.g., new products, efficiency gains, renewable energy)?', type: 'text', answer: '' },
        { id: 'gri-201-2-q4', question: 'What is the estimated financial impact of these opportunities?', type: 'text', answer: '' },
        { id: 'gri-201-2-q5', question: 'How are climate-related risks and opportunities integrated into financial planning and strategic decision-making', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-201-3'] = [
        { 
            id: 'gri-201-3-t1', 
            question: 'Coverage of Retirement Plans', 
            type: 'table', 
            tableHeaders: ['Retirement Plan Type', 'Available? (Yes/No)', '% of Employees Covered', 'Notes'],
            tableRows: [
                ['Defined contribution plans', '', '', ''],
                ['Defined benefit plans', '', '', ''],
                ['Other retirement plans', '', '', '']
            ],
            answer: []
        },
        { id: 'gri-201-3-q2', question: 'What is the current funding status of defined benefit obligations?', type: 'text', answer: '' },
        { id: 'gri-201-3-q3', question: 'How does the organization ensure long-term financial sustainability of retirement commitments?', type: 'text', answer: '' },
        { id: 'gri-201-3-q4', question: 'Who manages retirement plan assets?', type: 'text', answer: '' },
        { id: 'gri-201-3-q5', question: 'Are environmental, social, and governance (ESG) factors considered in plan investment policies?', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-201-4'] = [
        { 
            id: 'gri-201-4-t1', 
            question: 'Types of Assistance-Please disclose the following for the reporting year:', 
            type: 'table', 
            tableHeaders: ['Type of Assistance', 'Amount (Currency)', 'Notes/Conditions'],
            tableRows: [
                ['Tax relief/credits', '', ''],
                ['Grants/subsidies', '', ''],
                ['Investment incentives', '', ''],
                ['Export credits', '', ''],
                ['Other (please specify)', '', '']
            ],
            answer: []
        },
        { id: 'gri-201-4-q2', question: 'To what extent does the organization\'s financial sustainability depend on government assistance? Are there any future expectations for continued or increased financial support?', type: 'text', answer: '' },
        { id: 'gri-201-4-q3', question: 'Are there any future expectations for continued or increased financial support?', type: 'text', answer: '' }
    ];

    // GRI 202: Market Presence
    griQuestionsDB['gri-202-management'] = [
        { id: 'gri-202-mgmt-1', question: 'List policies/commitments related to market presence (e.g., pay policy, local hiring, living wage policy, fair compensation, non-discrimination in pay, collective bargaining). Provide links or document titles.', type: 'text', answer: '' },
        { 
            id: 'gri-202-mgmt-2', 
            question: 'Who is accountable for this topic? (Board/committee, executives, HR/Compensation, plant/site leaders.) How often is performance reviewed?', 
            type: 'table', 
            tableHeaders: ['Function/Committee', 'Responsibilities (oversight/implementation)', 'Review Frequency', 'Escalation/Reporting Line'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-202-mgmt-3', 
            question: 'State targets for entry-level pay positioning, living wage coverage, local hiring targets for senior management, timeline and KPIs.', 
            type: 'table', 
            tableHeaders: ['Objective', 'KPI & Unit', 'Target (FY)', 'Baseline (Year/Value)', 'Status (On/Behind)'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        { id: 'gri-202-mgmt-4', question: 'Describe processes to set/benchmark wages and to identify "local" candidates for senior roles (e.g., salary benchmarking, job evaluation, pay equity reviews, relocation policies, succession planning).', type: 'text', answer: '' },
        { id: 'gri-202-mgmt-5', question: 'How do you engage employees, unions, and communities on pay/hiring topics? What grievance channels exist? How are issues remediated?', type: 'text', answer: '' },
        { id: 'gri-202-mgmt-6', question: 'Methods, frequency and indicators used to evaluate the effectiveness of policies/practices (internal audit, HR analytics, external benchmarks).', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-202-1'] = [
        { 
            id: 'gri-202-1-t1', 
            question: 'List of significant locations of operation- Provide the list used for 202-1 and 202-2 reporting.', 
            type: 'table', 
            tableHeaders: ['Location/Site', 'City/Region', 'Country', 'Employee Headcount (approx.)', 'Included in Scope (Yes/No)'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        { id: 'gri-202-1-q2', question: 'List entry-level job families/grades included and any exclusions (e.g., seasonal/temporary/contractors).', type: 'text', answer: '' },
        { 
            id: 'gri-202-1-t3', 
            question: 'Identify the authority and the effective date for the local minimum wage used at each location.', 
            type: 'table', 
            tableHeaders: ['Location/Site', 'Minimum Wage (Currency & Period)', 'Source/Authority', 'Effective Date'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-202-1-t4', 
            question: 'Report basic entry-level wage by gender. If your HRIS recognizes additional gender identities, add columns as applicable.', 
            type: 'table', 
            tableHeaders: ['Location/Site', 'Period (FY)', 'Entry-Level Wage – Women (Currency)', 'Entry-Level Wage – Men (Currency)', 'Local Minimum Wage (Currency)', 'Ratio Women: Local Min', 'Ratio Men: Local Min', 'Notes/Assumptions'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-202-1-t5', 
            question: 'Provide aggregated ratios across all significant locations (weighted by headcount at entry level).', 
            type: 'table', 
            tableHeaders: ['Period (FY)', 'Weighted Avg Ratio – Women : Local Min', 'Weighted Avg Ratio – Men : Local Min', 'Coverage of Employees in Scope (%)'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        { id: 'gri-202-1-q6', question: 'Are temporary employees, part-time employees, and on-site contractors included? Explain scope and any material exclusions.', type: 'text', answer: '' },
        { 
            id: 'gri-202-1-t7', 
            question: 'Do you apply a living wage approach? If yes, describe the methodology and current coverage (% of employees at or above living wage).', 
            type: 'table', 
            tableHeaders: ['Location/Site', 'Category (Permanent/Temporary/Part-time/Contractor)', 'Included in 202-1? (Yes/No)', 'Notes'],
            tableRows: [['', '', '', '']],
            answer: []
        }
    ];

    griQuestionsDB['gri-202-2'] = [
        { id: 'gri-202-2-q1', question: 'Restate your working definitions for "senior management" and "local community" used in this disclosure.', type: 'text', answer: '' },
        { 
            id: 'gri-202-2-t2', 
            question: 'Senior management composition (current)-Provide numbers and proportions by location.', 
            type: 'table', 
            tableHeaders: ['Location/Site', 'Total Senior Management (Headcount)', 'Senior Management from Local Community (Headcount)', 'Proportion from Local Community (%)', 'Definition Applied (Local)', 'Notes'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-202-2-t3', 
            question: 'Senior management hires during the reporting period- Provide visibility on new senior-level hires and whether they were local.', 
            type: 'table', 
            tableHeaders: ['Location/Site', 'New Senior-Level Hires (Count)', 'Local Community Hires (Count)', '% Local Among New Hires', 'Key Roles/Functions', 'Notes'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-202-2-q4', question: 'Describe practices to attract, develop and promote local talent into senior roles (e.g., succession planning, leadership programs, relocation policy thresholds, community outreach, university partnerships).', type: 'text', answer: '' },
        { id: 'gri-202-2-q5', question: 'Explain any constraints (skill shortages, regulatory constraints, remote sites) and actions planned to improve local representation in senior management.', type: 'text', answer: '' }
    ];

    // GRI 203: Indirect Economic Impacts
    griQuestionsDB['gri-203-management'] = [
        { id: 'gri-203-mgmt-1', question: 'What policies/commitments guide your work on indirect economic impacts (e.g., community investment, local economic development, impact management)?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-2', question: 'Who is responsible for oversight and implementation (board/committee/executive/functions)? How often is performance reviewed?', type: 'text', answer: '' },
        { 
            id: 'gri-203-mgmt-3', 
            question: 'What objectives, targets and KPIs are in place?', 
            type: 'table', 
            tableHeaders: ['Objective', 'KPI & Unit', 'Target (FY)', 'Baseline (Year/Value)', 'Status (On/Behind)'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        { id: 'gri-203-mgmt-4', question: 'What processes are used to identify needs, select projects, and manage impacts (e.g., needs assessments, due diligence, partner selection, risk screening)?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-5', question: 'How do you engage stakeholders (communities, authorities, NGOs, suppliers) on this topic?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-6', question: 'What grievance and remediation mechanisms exist, and how are issues tracked to closure?', type: 'text', answer: '' },
        { id: 'gri-203-mgmt-7', question: 'How do you monitor and evaluate effectiveness (methods, frequency, indicators, responsibilities)?', type: 'text', answer: '' },
        { 
            id: 'gri-203-mgmt-8', 
            question: 'What were the latest evaluation findings and improvement actions?', 
            type: 'table', 
            tableHeaders: ['Period', 'Method (audit/review/assessment)', 'Key Findings', 'Improvement Actions', 'Completion Date'],
            tableRows: [['', '', '', '', '']],
            answer: []
        }
    ];

    griQuestionsDB['gri-203-1'] = [
        { 
            id: 'gri-203-1-t1', 
            question: 'List infrastructure projects and services supported during the reporting period.', 
            type: 'table', 
            tableHeaders: ['ID', 'Project/Service Name', 'Location (City/Country)', 'Type (Infrastructure/Service)', 'Description & Purpose', 'Community Need Addressed', 'Primary Beneficiaries (No./Group)', 'Investment Type (CAPEX/OPEX/In-kind/Pro-bono)', 'Amount (Currency)', 'Start–End (Dates)', 'Partners/Implementers', 'Implementation Status (Planned/Ongoing/Completed)'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-203-1-t2', 
            question: 'Provide a category breakdown.', 
            type: 'table', 
            tableHeaders: ['Category (tick all that apply per project)', 'Transport', 'Water/Sanitation', 'Energy/Power', 'Health', 'Education/Skills', 'Housing', 'Digital/Connectivity', 'Other (specify)'],
            tableRows: [['', '', '', '', '', '', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-203-1-t3', 
            question: 'Report expected and/or actual outcomes and public benefits (quantitative where possible).', 
            type: 'table', 
            tableHeaders: ['ID', 'Output Indicators (Units)', 'Outcome Indicators (Units)', 'Baseline (Year/Value)', 'Target (FY)', 'Actual (FY)', 'Verification/Source', 'Notes/Assumptions'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-203-1-q4', question: 'Describe the methodology and assumptions used to estimate beneficiaries and outcomes (e.g., surveys, administrative data, models).', type: 'text', answer: '' },
        { id: 'gri-203-1-q5', question: 'Outline responsibilities for operations & maintenance (O&M), handover/exit plans, and long-term sustainability of the projects.', type: 'text', answer: '' },
        { 
            id: 'gri-203-1-t6', 
            question: 'If applicable, indicate alignment with public plans/programs and SDGs (list targets/indicators).', 
            type: 'table', 
            tableHeaders: ['ID', 'O&M Owner', 'O&M Funding Source', 'Handover/Exit Plan', 'Aligned Public Plan/Program', 'Aligned SDG Targets'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        }
    ];

    griQuestionsDB['gri-203-2'] = [
        { 
            id: 'gri-203-2-t1', 
            question: 'Identify significant indirect economic impacts resulting from your activities, products, services, or investments. Provide the rationale for significance (scale, scope, irremediability, vulnerable groups, etc.). (Examples: Local enterprise growth; Job creation (indirect/induced); Supplier capability; Access to services; Productivity/time savings; Tourism; Tax base; Affordable finance; Technology transfer; Climate resilience)', 
            type: 'table', 
            tableHeaders: ['Impact Area', 'Mechanism (How impact occurs)', 'Primary Beneficiaries', 'Geographic Scope', 'Significance Rationale', 'Indicator(s) & Unit', 'Baseline', 'Result (FY)', 'Method/Model Used', 'Positive/Negative', 'Mitigation/Enhancement Actions'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-203-2-t2', 
            question: 'Report local procurement and supplier development contributions (if material).', 
            type: 'table', 
            tableHeaders: ['Region/Site', 'Spend on Local Suppliers (Currency)', '% of Total Spend', '# Local SMEs Supported', 'Supplier Training/Hours', 'Financing/Payment Support Provided', 'Notes'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-203-2-t3', 
            question: 'Report employment effects attributable to your activities (if material).', 
            type: 'table', 
            tableHeaders: ['Region/Site', 'Direct Employment (FTE)', 'Estimated Indirect Jobs (FTE)', 'Estimated Induced Jobs (FTE)', 'Estimation Method (e.g., I-O multipliers)', 'Avg Wage vs Local Avg (%)', 'Notes'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-203-2-t4', 
            question: 'Report access, affordability, and productivity effects for essential products/services (if applicable).', 
            type: 'table', 
            tableHeaders: ['Product/Service', 'Location/Segment', 'Access Change (e.g., coverage %)', 'Affordability Change (e.g., price vs income)', 'Time/Cost Savings (units)', 'Beneficiaries (#)', 'Method/Source'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        { 
            id: 'gri-203-2-t5', 
            question: 'Disclose any negative indirect economic impacts identified and the actions taken to prevent, mitigate, or remediate them.', 
            type: 'table', 
            tableHeaders: ['Impact Description', 'Affected Stakeholders', 'Severity/Scale', 'Action Taken', 'Outcome/Status', 'Next Steps'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-203-2-q6', question: 'Provide the future outlook (planned projects, expected impacts, timelines, and dependencies).', type: 'text', answer: '' }
    ];

    // GRI 205: Anti-corruption
    griQuestionsDB['gri-205-management'] = [
        { id: 'gri-205-mgmt-1', question: 'Does your organization have a formal anti-corruption policy?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-2', question: 'Which parts of your business operations and geographies are covered under this policy?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-3', question: 'How is the policy communicated internally (e.g., employee training, intranet, induction programs)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-4', question: 'How is the policy communicated externally (e.g., suppliers, contractors, partners)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-5', question: 'Who in your organization is accountable for anti-corruption oversight (e.g., Board, Audit Committee, Compliance function)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-6', question: 'How frequently does top management review anti-corruption risks and performance?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-7', question: 'Are there whistleblower mechanisms, ethics hotlines, or other reporting channels available?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-8', question: 'Does your organization conduct corruption risk assessments?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-9', question: 'How often are these assessments carried out (annually, bi-annually, or other)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-10', question: 'What methods or tools are used to identify corruption risks (e.g., internal audits, external assessments)?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-11', question: 'Which business areas, transactions, or geographies are most exposed to corruption risks?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-12', question: 'What internal controls, monitoring mechanisms, and audits are in place to prevent corruption?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-13', question: 'How are employees, contractors, and suppliers monitored for compliance?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-14', question: 'Does the organization investigate reported corruption incidents? If so, what procedures are followed?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-15', question: 'Does the organization provide anti-corruption training to employees?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-16', question: 'What percentage of employees (by category/level) have received training in the last reporting period?', type: 'text', answer: '' },
        { id: 'gri-205-mgmt-17', question: 'Is specialized training provided to high-risk roles (e.g., procurement, sales, public relations, government liaison)?', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-205-1'] = [
        { id: 'gri-205-1-q1', question: 'What percentage of total operations have been assessed for risks related to corruption?', type: 'text', answer: '' },
        { id: 'gri-205-1-q2', question: 'Please describe the methodology and scope of these assessments.', type: 'text', answer: '' },
        { id: 'gri-205-1-q3', question: 'Which regions, subsidiaries, or departments were found to be at higher risk?', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-205-2'] = [
        { id: 'gri-205-2-q1', question: 'How many employees have been informed about the organization\'s anti-corruption policies and procedures?', type: 'text', answer: '' },
        { id: 'gri-205-2-q2', question: 'What proportion of governance body members, employees, and business partners received anti-corruption training?', type: 'text', answer: '' },
        { id: 'gri-205-2-q3', question: 'How are suppliers, contractors, and third parties informed about anti-corruption expectations?', type: 'text', answer: '' },
        { id: 'gri-205-2-q4', question: 'Are there records of training completion and monitoring of training effectiveness?', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-205-3'] = [
        { id: 'gri-205-3-q1', question: 'Were there any confirmed incidents of corruption during the reporting period?', type: 'text', answer: '' },
        { id: 'gri-205-3-q2', question: 'If yes, how many incidents were reported and investigated?', type: 'text', answer: '' },
        { id: 'gri-205-3-q3', question: 'What disciplinary actions were taken (e.g., employee dismissal, contract termination)?', type: 'text', answer: '' },
        { id: 'gri-205-3-q4', question: 'Were any public legal cases regarding corruption brought against the organization or employees?', type: 'text', answer: '' },
        { id: 'gri-205-3-q5', question: 'What measures were implemented to prevent recurrence?', type: 'text', answer: '' }
    ];

    // GRI 206: Anti-competitive Behavior
    griQuestionsDB['gri-206-management'] = [
        { id: 'gri-206-mgmt-1', question: 'Does the organization have a formal Anti-Competitive Behaviour / Competition Law Policy? Provide approval date and version.', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-2', question: 'Who has overall accountability and operational responsibility for competition-law compliance?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-3', question: 'How does the organization identify and assess risks of anti-competitive behaviour?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-4', question: 'What preventive controls and procedures are in place to avoid anti-competitive behaviour?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-5', question: 'What detection and monitoring mechanisms are used (audits, communication monitoring, transaction reviews, etc.)?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-6', question: 'What KPIs or performance indicators are tracked for competition law compliance?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-7', question: 'What training programmes are in place on competition law? Provide details on scope, frequency, and completion rates.', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-8', question: 'How is awareness about anti-competitive risks communicated internally?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-9', question: 'How are distributors, agents, partners, or joint ventures assessed for competition-related risks?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-10', question: 'What contractual safeguards are included to address anti-competitive behaviour risks?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-11', question: 'What mechanisms are available for employees and stakeholders to report suspected anti-competitive behaviour?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-12', question: 'How are suspected incidents investigated and what disciplinary or remedial actions are taken?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-13', question: 'How are competition law issues addressed in mergers, acquisitions, or strategic transactions?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-14', question: 'What is the process for engaging or cooperating with competition authorities?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-15', question: 'How are records relevant to competition compliance maintained and retained?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-16', question: 'How is the competition compliance programme integrated with other compliance programmes (e.g., anti-corruption, procurement)?', type: 'text', answer: '' },
        { id: 'gri-206-mgmt-17', question: 'How are lessons learned from incidents, audits, or regulatory actions incorporated into programme improvements?', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-206-1'] = [
        { 
            id: 'gri-206-1-t1', 
            question: 'State the number of legal actions pending or completed during the reporting period. For each case, provide: Jurisdiction (country, regulator), Case reference/name, Parties involved, Start date and status (Pending / Completed / Settled / Dismissed / Judgment), Summary of allegations, Legal basis or statute, Outcome or main decision, Penalties or settlements (currency and amount), Remedial or corrective actions taken', 
            type: 'table', 
            tableHeaders: ['#', 'Jurisdiction', 'Case Ref.', 'Start Date', 'Status', 'Allegation Summary', 'Outcome / Decision', 'Penalty (Local)', 'Penalty (USD)', 'Remediation / Corrective Action', 'Evidence Attached'],
            tableRows: [['1', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        },
        { id: 'gri-206-1-q2', question: 'What were the financial impacts (fines, settlements, provisions) during the reporting period?', type: 'text', answer: '' },
        { id: 'gri-206-1-q3', question: 'What remedial or corrective actions were taken in response to incidents?', type: 'text', answer: '' },
        { id: 'gri-206-1-q4', question: 'Did the organization seek leniency, immunity, or cooperation agreements with regulators? Provide details.', type: 'text', answer: '' },
        { id: 'gri-206-1-q6', question: 'Were there ongoing investigations (not yet legal actions) during the reporting period? Provide brief details.', type: 'text', answer: '' },
        { id: 'gri-206-1-q7', question: 'If no legal actions occurred, provide an attestation from the Head of Legal/Compliance confirming this.', type: 'text', answer: '' }
    ];

    // GRI 207: Tax
    griQuestionsDB['gri-207-management'] = [
        { id: 'gri-207-mgmt-1', question: 'Does the organization have a formal Tax Policy / Tax Strategy? Provide title, approval authority, approval date, version and the scope (group, subsidiaries, JVs).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-2', question: 'Does the Tax Policy state the organisation\'s position on complying with the letter and the spirit of the law? If yes, paste the exact wording or summary.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-3', question: 'Does the Tax Policy include positions on: tax planning, use of tax incentives, use of tax havens/low-tax jurisdictions, transfer pricing, and profit allocation? Provide specifics.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-4', question: 'Are there any publicly-stated tax principles (e.g., commitment to responsible tax, alignment with SDGs, contribution to public finances)? Provide text and reference.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-5', question: 'Which governance body has ultimate oversight of tax strategy (Board, Audit Committee, Risk Committee)? Provide committee TOR or minute reference.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-6', question: 'Who is accountable for tax at the executive level (e.g., CFO, Head of Tax, Chief Legal Officer)? Provide role description and escalation lines.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-7', question: 'How often is tax strategy and material tax risk reported to the highest governance body? Provide sample report date(s).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-8', question: 'Describe the tax governance, control and risk management framework (how tax risks are identified, evaluated, managed and monitored).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-9', question: 'Is there a tax risk register or tax risk heatmap? If yes, attach latest extract and describe methodology for materiality and likelihood.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-10', question: 'How are significant or uncertain tax positions identified and accounted for (tax provisioning policy and judgement process)?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-11', question: 'Describe the processes for tax compliance (corporate income tax, VAT/GST, payroll withholding, indirect taxes) and who owns each compliance area.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-12', question: 'How does the organisation ensure consistent tax accounting across jurisdictions (policies, chart of accounts mapping, tax provision procedures)?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-13', question: 'What systems and tools are used to collect tax-relevant data (ERP, tax engines, country packs)? Provide example data flow for a tax quarterly provision.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-14', question: 'Describe the process to identify tax jurisdictions and to collect country-level data required for country-by-country reporting (entities in consolidated accounts, permanent establishments, dormant entities).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-15', question: 'What reconciliations and controls exist between consolidated financials and country data (reconciliation owner, frequency, exception handling)?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-16', question: 'Describe how the organisation engages with tax authorities (proactive cooperation, APAs, rulings, advance pricing arrangements, voluntary disclosures). Provide examples.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-17', question: 'How are tax controversies and disputes managed (internal owner, use of external counsel, escalation, remedial/settlement principles)? Provide counts of ongoing / concluded disputes in the reporting period.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-18', question: 'How is tax risk considered in M&A and major transactions (due diligence checklist items, pre-transaction tax opinion, post-deal integration controls)?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-19', question: 'How are third-party arrangements (agents, distributors, financing counterparties) assessed for tax risk?', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-20', question: 'How does the organisation identify and collect stakeholder views on tax (investors, government, civil society)? Describe processes to consider and respond to tax-related stakeholder concerns.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-21', question: 'Is there a transparent public position or engagement policy for tax advocacy and lobbying? Provide policy or examples.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-22', question: 'Describe tax-related training (audience, frequency, compulsory modules for finance/sales/procurement). Provide completion rates.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-23', question: 'Are tax objectives built into performance indicators or incentives for relevant staff? Describe.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-24', question: 'What internal and external assurance is performed over tax disclosures and country-by-country data? Provide assurance scope and opinion (if any).', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-25', question: 'What KPIs are used to measure the effectiveness of the tax function (e.g., # of tax audits, tax paid / effective tax rate, material uncertain tax positions, % of country packs reconciled)? Provide targets and latest values.', type: 'text', answer: '' },
        { id: 'gri-207-mgmt-26', question: 'How are lessons from audits, disputes and stakeholder feedback tracked and implemented?', type: 'text', answer: '' }
    ];
    griQuestionsDB['gri-207-1'] = [
        { id: 'gri-207-1-q1a', question: 'Provide a narrative description of the organisation\'s approach to tax. Address the following: a. The organisation\'s tax objectives and priorities.', type: 'text', answer: '' },
        { id: 'gri-207-1-q1b', question: 'b. The extent to which tax strategy aligns with overall business strategy.', type: 'text', answer: '' },
        { id: 'gri-207-1-q1c', question: 'c. The organisation\'s risk appetite in relation to tax (how conservative / aggressive the approach is).', type: 'text', answer: '' },
        { id: 'gri-207-1-q1d', question: 'd. Examples of tax practices the organisation avoids because they are inconsistent with its approach to tax.', type: 'text', answer: '' },
        { id: 'gri-207-1-q1e', question: 'e. How the organisation balances stakeholder expectations (e.g., contribution to public finances) with lawful tax planning.', type: 'text', answer: '' },
        { id: 'gri-207-1-q2', question: 'Attach the Tax Policy or Tax Strategy document and provide the sign-off (who approved it).', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-207-2'] = [
        { id: 'gri-207-2-q1a', question: 'Provide a description of the tax governance and control framework, covering: a. The governance body or executive-level position accountable for compliance with the tax strategy.', type: 'text', answer: '' },
        { id: 'gri-207-2-q1b', question: 'b. How the approach to tax is embedded across the organisation (processes, responsibilities, systems).', type: 'text', answer: '' },
        { id: 'gri-207-2-q1c', question: 'c. How tax risks are identified, managed and monitored (risk processes, tax risk owner).', type: 'text', answer: '' },
        { id: 'gri-207-2-q1d', question: 'd. How the organisation evaluates compliance with the tax governance and control framework (internal audit reviews, testing).', type: 'text', answer: '' },
        { id: 'gri-207-2-q1e', question: 'e. Mechanisms for reporting concerns about unethical or unlawful behaviour related to tax.', type: 'text', answer: '' },
        { id: 'gri-207-2-q2', question: 'Provide a summary of assurance performed on tax governance/controls (internal audit, external assurance) and reference any assurance opinions.', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-207-3'] = [
        { id: 'gri-207-3-q1', question: 'Describe the organisation\'s process for identifying and collecting stakeholder views on tax (internal and external stakeholders).', type: 'text', answer: '' },
        { id: 'gri-207-3-q2', question: 'How are tax-related concerns assessed, escalated and resolved? Provide examples of material concerns raised and outcomes (if disclosure is permitted).', type: 'text', answer: '' }
    ];

    griQuestionsDB['gri-207-4'] = [
        { 
            id: 'gri-207-4-t1', 
            question: 'Country-by-Country Reporting (public CbCR)', 
            type: 'table', 
            tableHeaders: ['Sr.no', 'Tax jurisdiction (country)', 'Constituent entities (names)', 'Main business activity in jurisdiction', 'Total revenue (local)', 'Revenue — related-party (local)', 'Revenue — third-party (local)', 'Profit / (loss) before tax (local)', 'Income tax paid (cash) (local)', 'Income tax accrued / (charge) (local)', 'Stated capital (local)', 'Accumulated earnings / retained earnings (local)', 'Number of employees', 'Tangible assets (local)', 'Balance of intra-company debt (local)', 'Basis for interest rate on intra-company debt', 'Significant uncertain tax positions (brief)', 'Taxes withheld & paid on behalf of employees (local)', 'Taxes collected from customers (local)', 'Industry-related & other payments to governments (local)', 'Notes / Reconciliations / Attachments'],
            tableRows: [['1', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        }
    ];
}

function getGeneralSectorSeedText() {
    return `GRI General Sector
200
GRI 201: Economic Performance 2016
Topic management disclosures
1.\tPlease describe the organization\'s policies and strategies related to economic performance.
2.\tHow do these policies integrate with overall business strategy?
3.\tWho is responsible for economic performance at the highest governance level?
4.\tHow is oversight of financial and economic risks conducted?
5.\tWhat actions or programs has the organization undertaken to ensure economic sustainability and resilience (e.g., cost management, investments, diversification, sustainability integration)?
6.\tWhat monitoring mechanisms (KPIs, dashboards, reporting systems) are in place to track economic performance?
7.\tHow frequently are results reviewed and by whom?
8.\tHow does the organization engage with stakeholders (e.g., investors, employees, regulators, communities) regarding its economic performance and impacts?
Topic disclosures
201-1: Direct economic value generated and distributed (EVG&D)
1.\tEconomic Value Generated- Please provide the following information for the reporting period:
Component\tAmount (Currency)\tNotes/Comments
Revenues\t\t
Other income (e.g., investments, royalties)\t\t
Total economic value generated\t\t
2.\tEconomic Value Distributed- Please provide the following information for the reporting period:
Component\tAmount (Currency)\tNotes/Comments
Operating costs\t\t
Employee wages and benefits\t\t
Payments to providers of capital (e.g., dividends, interest)\t\t
Payments to government (taxes, duties)\t\t
Community investments\t\t
Total economic value distributed\t\t
3.\tPlease explain how retained value is reinvested or allocated.
201-2: Financial implications and other risks and opportunities due to climate change
1.\tWhat are the significant financial risks the organization faces due to climate change (e.g., physical risks, transition risks, regulatory changes)?
2.\tWhat is the estimated financial impact of these risks?
3.\tWhat climate-related opportunities does the organization expect (e.g., new products, efficiency gains, renewable energy)?
4.\tWhat is the estimated financial impact of these opportunities?
5.\tHow are climate-related risks and opportunities integrated into financial planning and strategic decision-making
201-3: Defined benefit plan obligations and other retirement plans
1. Coverage of Retirement Plans
Retirement Plan Type\tAvailable? (Yes/No)\t% of Employees Covered\tNotes
Defined contribution plans\t\t\t
Defined benefit plans\t\t\t
Other retirement plans\t\t\t
2.What is the current funding status of defined benefit obligations?
3.How does the organization ensure long-term financial sustainability of retirement commitments?
4.Who manages retirement plan assets?
5.Are environmental, social, and governance (ESG) factors considered in plan investment policies?
201-4: Financial assistance received from government
1.\tTypes of Assistance-Please disclose the following for the reporting year:
Type of Assistance\tAmount (Currency)\tNotes/Conditions
Tax relief/credits\t\t
Grants/subsidies\t\t
Investment incentives\t\t
Export credits\t\t
Other (please specify)\t\t
2.\tTo what extent does the organization\'s financial sustainability depend on government assistance?
3.\tAre there any future expectations for continued or increased financial support?
GRI 202: Market Presence (2016) 
Topic management disclosures
1.\tList policies/commitments related to market presence (e.g., pay policy, local hiring, living wage policy, fair compensation, non-discrimination in pay, collective bargaining). Provide links or document titles.
2.\tWho is accountable for this topic? (Board/committee, executives, HR/Compensation, plant/site leaders.) How often is performance reviewed?
Function/Committee\tResponsibilities (oversight/implementation)\tReview Frequency\tEscalation/Reporting Line

3.\tState targets for entry-level pay positioning, living wage coverage, local hiring targets for senior management, timeline and KPIs.
Objective\tKPI & Unit\tTarget (FY)\tBaseline (Year/Value)\tStatus (On/Behind)

4. Describe processes to set/benchmark wages and to identify "local" candidates for senior roles (e.g., salary benchmarking, job evaluation, pay equity reviews, relocation policies, succession planning).
5.How do you engage employees, unions, and communities on pay/hiring topics? What grievance channels exist? How are issues remediated?
6.Methods, frequency and indicators used to evaluate the effectiveness of policies/practices (internal audit, HR analytics, external benchmarks).
Topic disclosures
202-1: Ratios of standard entry-level wage by gender compared to local minimum wage
1.\tList of significant locations of operation- Provide the list used for 202-1 and 202-2 reporting.
Location/Site\tCity/Region\tCountry\tEmployee Headcount (approx.)\tIncluded in Scope (Yes/No)

2. List entry-level job families/grades included and any exclusions (e.g., seasonal/temporary/contractors).
3. Identify the authority and the effective date for the local minimum wage used at each location.
Location/Site\tMinimum Wage (Currency & Period)\tSource/Authority\tEffective Date

4. Report basic entry-level wage by gender. If your HRIS recognizes additional gender identities, add columns as applicable.
Location/Site\tPeriod (FY)\tEntry-Level Wage – Women (Currency)\tEntry-Level Wage – Men (Currency)\tLocal Minimum Wage (Currency)\tRatio Women: Local Min\tRatio Men: Local Min\tNotes/Assumptions

5. Provide aggregated ratios across all significant locations (weighted by headcount at entry level).
Period (FY)\tWeighted Avg Ratio – Women : Local Min\tWeighted Avg Ratio – Men : Local Min\tCoverage of Employees in Scope (%)

6.\tAre temporary employees, part-time employees, and on-site contractors included? Explain scope and any material exclusions.
7.\tDo you apply a living wage approach? If yes, describe the methodology and current coverage (% of employees at or above living wage).
Location/Site\tCategory (Permanent/Temporary/Part-time/Contractor)\tIncluded in 202-1? (Yes/No)\tNotes

202-2: Proportion of senior management hired from the local community
1. Restate your working definitions for "senior management" and "local community" used in this disclosure.
2.\tSenior management composition (current)-Provide numbers and proportions by location.
Location/Site\tTotal Senior Management (Headcount)\tSenior Management from Local Community (Headcount)\tProportion from Local Community (%)\tDefinition Applied (Local)\tNotes
3.\tSenior management hires during the reporting period- Provide visibility on new senior-level hires and whether they were local.
Location/Site\tNew Senior-Level Hires (Count)\tLocal Community Hires (Count)\t% Local Among New Hires\tKey Roles/Functions\tNotes

4. Describe practices to attract, develop and promote local talent into senior roles (e.g., succession planning, leadership programs, relocation policy thresholds, community outreach, university partnerships).
5.Explain any constraints (skill shortages, regulatory constraints, remote sites) and actions planned to improve local representation in senior management.
GRI 203: Indirect Economic Impacts (2016)
Topic management disclosures
1.\tWhat policies/commitments guide your work on indirect economic impacts (e.g., community investment, local economic development, impact management)?
2.\tWho is responsible for oversight and implementation (board/committee/executive/functions)? How often is performance reviewed?
3.\tWhat objectives, targets and KPIs are in place?
Objective\tKPI & Unit\tTarget (FY)\tBaseline (Year/Value)\tStatus (On/Behind)
4.\tWhat processes are used to identify needs, select projects, and manage impacts (e.g., needs assessments, due diligence, partner selection, risk screening)?
5.\tHow do you engage stakeholders (communities, authorities, NGOs, suppliers) on this topic?
6.\tWhat grievance and remediation mechanisms exist, and how are issues tracked to closure?
7.\tHow do you monitor and evaluate effectiveness (methods, frequency, indicators, responsibilities)?
8.\tWhat were the latest evaluation findings and improvement actions?
Period\tMethod (audit/review/assessment)\tKey Findings\tImprovement Actions\tCompletion Date

Topic disclosures
203-1: Infrastructure investments and services supported
1.\tList infrastructure projects and services supported during the reporting period.
ID\tProject/Service Name\tLocation (City/Country)\tType (Infrastructure/Service)\tDescription & Purpose\tCommunity Need Addressed\tPrimary Beneficiaries (No./Group)\tInvestment Type (CAPEX/OPEX/In-kind/Pro-bono)\tAmount (Currency)\tStart–End (Dates)\tPartners/Implementers\tImplementation Status (Planned/Ongoing/Completed)
2.\tProvide a category breakdown.
Category (tick all that apply per project)\tTransport\tWater/Sanitation\tEnergy/Power\tHealth\tEducation/Skills\tHousing\tDigital/Connectivity\tOther (specify)
3.\tReport expected and/or actual outcomes and public benefits (quantitative where possible).
ID\tOutput Indicators (Units)\tOutcome Indicators (Units)\tBaseline (Year/Value)\tTarget (FY)\tActual (FY)\tVerification/Source\tNotes/Assumptions
4.\tDescribe the methodology and assumptions used to estimate beneficiaries and outcomes (e.g., surveys, administrative data, models).
5.\tOutline responsibilities for operations & maintenance (O&M), handover/exit plans, and long-term sustainability of the projects.
6.\tIf applicable, indicate alignment with public plans/programs and SDGs (list targets/indicators).
ID\tO&M Owner\tO&M Funding Source\tHandover/Exit Plan\tAligned Public Plan/Program\tAligned SDG Targets

203-2: Significant indirect economic impacts
1.\tIdentify significant indirect economic impacts resulting from your activities, products, services, or investments. Provide the rationale for significance (scale, scope, irremediability, vulnerable groups, etc.). (Examples: Local enterprise growth; Job creation (indirect/induced); Supplier capability; Access to services; Productivity/time savings; Tourism; Tax base; Affordable finance; Technology transfer; Climate resilience)
Impact Area\tMechanism (How impact occurs)\tPrimary Beneficiaries\tGeographic Scope\tSignificance Rationale\tIndicator(s) & Unit\tBaseline\tResult (FY)\tMethod/Model Used\tPositive/Negative\tMitigation/Enhancement Actions
\t\t\t\t\t\t\t\t\t\t
2.\tReport local procurement and supplier development contributions (if material).
Region/Site\tSpend on Local Suppliers (Currency)\t% of Total Spend\t# Local SMEs Supported\tSupplier Training/Hours\tFinancing/Payment Support Provided\tNotes
3.\tReport employment effects attributable to your activities (if material).
Region/Site\tDirect Employment (FTE)\tEstimated Indirect Jobs (FTE)\tEstimated Induced Jobs (FTE)\tEstimation Method (e.g., I-O multipliers)\tAvg Wage vs Local Avg (%)\tNotes
4.\tReport access, affordability, and productivity effects for essential products/services (if applicable).
Product/Service\tLocation/Segment\tAccess Change (e.g., coverage %)\tAffordability Change (e.g., price vs income)\tTime/Cost Savings (units)\tBeneficiaries (#)\tMethod/Source
5.\tDisclose any negative indirect economic impacts identified and the actions taken to prevent, mitigate, or remediate them.
Impact Description\tAffected Stakeholders\tSeverity/Scale\tAction Taken\tOutcome/Status\tNext Steps
6.\tProvide the future outlook (planned projects, expected impacts, timelines, and dependencies).
GRI 205: Anti-corruption 2016
Topic management disclosures
1.\tDoes your organization have a formal anti-corruption policy?
2.\tWhich parts of your business operations and geographies are covered under this policy?
3.\tHow is the policy communicated internally (e.g., employee training, intranet, induction programs)?
4.\tHow is the policy communicated externally (e.g., suppliers, contractors, partners)?
5.\tWho in your organization is accountable for anti-corruption oversight (e.g., Board, Audit Committee, Compliance function)?
6.\tHow frequently does top management review anti-corruption risks and performance?
7.\tAre there whistleblower mechanisms, ethics hotlines, or other reporting channels available?
8.\tDoes your organization conduct corruption risk assessments?
9.\tHow often are these assessments carried out (annually, bi-annually, or other)?
10.\tWhat methods or tools are used to identify corruption risks (e.g., internal audits, external assessments)?
11.\tWhich business areas, transactions, or geographies are most exposed to corruption risks?
12.\tWhat internal controls, monitoring mechanisms, and audits are in place to prevent corruption?
13.\tHow are employees, contractors, and suppliers monitored for compliance?
14.\tDoes the organization investigate reported corruption incidents? If so, what procedures are followed?
15.\tDoes the organization provide anti-corruption training to employees?
16.\tWhat percentage of employees (by category/level) have received training in the last reporting period?
17.\tIs specialized training provided to high-risk roles (e.g., procurement, sales, public relations, government liaison)?
Topic disclosures
Disclosure 205-1: Operations Assessed for Risks Related to Corruption
1.\tWhat percentage of total operations have been assessed for risks related to corruption?
2.\tPlease describe the methodology and scope of these assessments.
3.\tWhich regions, subsidiaries, or departments were found to be at higher risk?
Disclosure 205-2: Communication and Training About Anti-corruption Policies and Procedures
1.\tHow many employees have been informed about the organization\'s anti-corruption policies and procedures?
2.\tWhat proportion of governance body members, employees, and business partners received anti-corruption training?
3.\tHow are suppliers, contractors, and third parties informed about anti-corruption expectations?
4.\tAre there records of training completion and monitoring of training effectiveness?

Disclosure 205-3: Confirmed Incidents of Corruption and Actions Taken
1.\tWere there any confirmed incidents of corruption during the reporting period?
2.\tIf yes, how many incidents were reported and investigated?
3.\tWhat disciplinary actions were taken (e.g., employee dismissal, contract termination)?
4.\tWere any public legal cases regarding corruption brought against the organization or employees?
5.\tWhat measures were implemented to prevent recurrence?

GRI 206: Anti-competitive Behavior (2016)
Topic management disclosures
1.\tDoes the organization have a formal Anti-Competitive Behaviour / Competition Law Policy? Provide approval date and version.
2.\tWho has overall accountability and operational responsibility for competition-law compliance?
3.\tHow does the organization identify and assess risks of anti-competitive behaviour?
4.\tWhat preventive controls and procedures are in place to avoid anti-competitive behaviour?
5.\tWhat detection and monitoring mechanisms are used (audits, communication monitoring, transaction reviews, etc.)?
6.\tWhat KPIs or performance indicators are tracked for competition law compliance?
7.\tWhat training programmes are in place on competition law? Provide details on scope, frequency, and completion rates.
8.\tHow is awareness about anti-competitive risks communicated internally?
9.\tHow are distributors, agents, partners, or joint ventures assessed for competition-related risks?
10.\tWhat contractual safeguards are included to address anti-competitive behaviour risks?
11.\tWhat mechanisms are available for employees and stakeholders to report suspected anti-competitive behaviour?
12.\tHow are suspected incidents investigated and what disciplinary or remedial actions are taken?
13.\tHow are competition law issues addressed in mergers, acquisitions, or strategic transactions?
14.\tWhat is the process for engaging or cooperating with competition authorities?
15.\tHow are records relevant to competition compliance maintained and retained?
16.\tHow is the competition compliance programme integrated with other compliance programmes (e.g., anti-corruption, procurement)?
17.\tHow are lessons learned from incidents, audits, or regulatory actions incorporated into programme improvements?
Topic disclosures
206-1: Legal actions for anti-competitive behaviour, anti-trust, and monopoly practices
1.\tState the number of legal actions pending or completed during the reporting period. For each case, provide:
o\tJurisdiction (country, regulator)
o\tCase reference/name
o\tParties involved
o\tStart date and status (Pending / Completed / Settled / Dismissed / Judgment)
o\tSummary of allegations
o\tLegal basis or statute
o\tOutcome or main decision
o\tPenalties or settlements (currency and amount)
o\tRemedial or corrective actions taken
#\tJurisdiction\tCase Ref.\tStart Date\tStatus\tAllegation Summary\tOutcome / Decision\tPenalty (Local)\tPenalty (USD)\tRemediation / Corrective Action\tEvidence Attached
1\t\t\t\t\t\t\t\t\t

2.\tWhat were the financial impacts (fines, settlements, provisions) during the reporting period?
3.\tWhat remedial or corrective actions were taken in response to incidents?
4.\tDid the organization seek leniency, immunity, or cooperation agreements with regulators? Provide details.
6.\tWere there ongoing investigations (not yet legal actions) during the reporting period? Provide brief details.
7.\tIf no legal actions occurred, provide an attestation from the Head of Legal/Compliance confirming this.
GRI 207: Tax (2019)
Topic management disclosures
1.\tDoes the organization have a formal Tax Policy / Tax Strategy? Provide title, approval authority, approval date, version and the scope (group, subsidiaries, JVs).
2.\tDoes the Tax Policy state the organisation\'s position on complying with the letter and the spirit of the law? If yes, paste the exact wording or summary.
3.\tDoes the Tax Policy include positions on: tax planning, use of tax incentives, use of tax havens/low-tax jurisdictions, transfer pricing, and profit allocation? Provide specifics.
4.\tAre there any publicly-stated tax principles (e.g., commitment to responsible tax, alignment with SDGs, contribution to public finances)? Provide text and reference.
5.\tWhich governance body has ultimate oversight of tax strategy (Board, Audit Committee, Risk Committee)? Provide committee TOR or minute reference.
6.\tWho is accountable for tax at the executive level (e.g., CFO, Head of Tax, Chief Legal Officer)? Provide role description and escalation lines.
7.\tHow often is tax strategy and material tax risk reported to the highest governance body? Provide sample report date(s).
8.\tDescribe the tax governance, control and risk management framework (how tax risks are identified, evaluated, managed and monitored).
9.\tIs there a tax risk register or tax risk heatmap? If yes, attach latest extract and describe methodology for materiality and likelihood.
10.\tHow are significant or uncertain tax positions identified and accounted for (tax provisioning policy and judgement process)?
11.\tDescribe the processes for tax compliance (corporate income tax, VAT/GST, payroll withholding, indirect taxes) and who owns each compliance area.
12.\tHow does the organisation ensure consistent tax accounting across jurisdictions (policies, chart of accounts mapping, tax provision procedures)?
13.\tWhat systems and tools are used to collect tax-relevant data (ERP, tax engines, country packs)? Provide example data flow for a tax quarterly provision.
14.\tDescribe the process to identify tax jurisdictions and to collect country-level data required for country-by-country reporting (entities in consolidated accounts, permanent establishments, dormant entities).
15.\tWhat reconciliations and controls exist between consolidated financials and country data (reconciliation owner, frequency, exception handling)?
16.\tDescribe how the organisation engages with tax authorities (proactive cooperation, APAs, rulings, advance pricing arrangements, voluntary disclosures). Provide examples.
17.\tHow are tax controversies and disputes managed (internal owner, use of external counsel, escalation, remedial/settlement principles)? Provide counts of ongoing / concluded disputes in the reporting period.
18.\tHow is tax risk considered in M&A and major transactions (due diligence checklist items, pre-transaction tax opinion, post-deal integration controls)?
19.\tHow are third-party arrangements (agents, distributors, financing counterparties) assessed for tax risk?
20.\tHow does the organisation identify and collect stakeholder views on tax (investors, government, civil society)? Describe processes to consider and respond to tax-related stakeholder concerns.
21.\tIs there a transparent public position or engagement policy for tax advocacy and lobbying? Provide policy or examples.
22.\tDescribe tax-related training (audience, frequency, compulsory modules for finance/sales/procurement). Provide completion rates.
23.\tAre tax objectives built into performance indicators or incentives for relevant staff? Describe.
24.\tWhat internal and external assurance is performed over tax disclosures and country-by-country data? Provide assurance scope and opinion (if any).
25.\tWhat KPIs are used to measure the effectiveness of the tax function (e.g., # of tax audits, tax paid / effective tax rate, material uncertain tax positions, % of country packs reconciled)? Provide targets and latest values.
26.\tHow are lessons from audits, disputes and stakeholder feedback tracked and implemented?
Topic disclosures
207-1: Approach to tax
1.\tProvide a narrative description of the organisation\'s approach to tax. Address the following:
a. The organisation\'s tax objectives and priorities.
b. The extent to which tax strategy aligns with overall business strategy.
c. The organisation\'s risk appetite in relation to tax (how conservative / aggressive the approach is).
d. Examples of tax practices the organisation avoids because they are inconsistent with its approach to tax.
e. How the organisation balances stakeholder expectations (e.g., contribution to public finances) with lawful tax planning.
2.\tAttach the Tax Policy or Tax Strategy document and provide the sign-off (who approved it).
207-2: Tax governance, control & risk management
1.\tProvide a description of the tax governance and control framework, covering:
a. The governance body or executive-level position accountable for compliance with the tax strategy.
b. How the approach to tax is embedded across the organisation (processes, responsibilities, systems).
c. How tax risks are identified, managed and monitored (risk processes, tax risk owner).
d. How the organisation evaluates compliance with the tax governance and control framework (internal audit reviews, testing).
e. Mechanisms for reporting concerns about unethical or unlawful behaviour related to tax.
2.\tProvide a summary of assurance performed on tax governance/controls (internal audit, external assurance) and reference any assurance opinions.
207-3: Stakeholder engagement and management of concerns related to tax
1.\tDescribe the organisation\'s process for identifying and collecting stakeholder views on tax (internal and external stakeholders).
2.\tHow are tax-related concerns assessed, escalated and resolved? Provide examples of material concerns raised and outcomes (if disclosure is permitted). 
207-4: Country-by-Country Reporting (public CbCR)
Sr.no\tTax jurisdiction (country)\tConstituent entities (names)\tMain business activity in jurisdiction\tTotal revenue (local)\tRevenue — related-party (local)\tRevenue — third-party (local)\tProfit / (loss) before tax (local)\tIncome tax paid (cash) (local)\tIncome tax accrued / (charge) (local)\tStated capital (local)\tAccumulated earnings / retained earnings (local)\tNumber of employees\tTangible assets (local)\tBalance of intra-company debt (local)\tBasis for interest rate on intra-company debt\tSignificant uncertain tax positions (brief)\tTaxes withheld & paid on behalf of employees (local)\tTaxes collected from customers (local)\tIndustry-related & other payments to governments (local)\tNotes / Reconciliations / Attachments
1\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t

300
GRI 301: Materials (2016)
Topic management disclosures
1.\tDoes the organization have a policy on sustainable material sourcing and usage?
2.\tAre there specific commitments to reduce the use of virgin/raw materials?
3.\tDoes the organization have goals or targets for increasing recycled or renewable material content?
4.\tWho is responsible for managing material use and circularity at the organizational level?
5.\tHow is accountability for material management integrated into corporate governance?
6.\tDoes the board or senior management oversee material use, recycling, and circular economy practices?
7.\tHow does the organization identify material-related risks and opportunities (e.g., supply scarcity, cost, environmental impact)?
8.\tWhat assessment tools or frameworks are used to evaluate the environmental impact of material use?
9.\tHow are stakeholders consulted regarding materials sourcing and usage?
10.\tWhat programs or initiatives are in place to reduce material consumption and improve material efficiency?
11.\tHow does the organization monitor progress toward reducing virgin material use?
12.\tHow is performance on materials (use, reuse, recycling) tracked and reported internally?
13.\tHow does the organization engage suppliers to encourage use of recycled or renewable materials?
14.\tAre sustainability criteria included in procurement policies related to materials?
15.\tWhat percentage of suppliers are assessed on their material sourcing practices?
16.\tWhat innovations or R&D initiatives are being pursued to substitute materials with more sustainable alternatives?
17.\tHow does the organization promote product design that reduces raw material usage?
18.\tWhat actions are taken to increase material recovery, reuse, and recycling at the end-of-life stage?
Topic disclosures
GRI 301-1: Materials used by weight or volume
1.\tWhat is the total weight or volume of materials used to produce and package the organization's products and services during the reporting period?
2.\tProvide a breakdown by:
o\tNon-renewable materials (by type and weight/volume)
o\tRenewable materials (by type and weight/volume)
#\tMaterial / component\tCategory (Renewable / Non-renewable)\tUse (Production / Packaging / Both)\tTotal quantity (unit — e.g., t / kg / m³)\t% of total materials used\tSources (own production / purchased)\tNotes / assumptions\tEvidence attached
1\t\t\t\t\t\t\t\t

3.\tWhat measurement methodologies are used to calculate these figures?
4.\tHow are data sources verified (internally or externally)?
GRI 301-2: Recycled input materials used
1.\tWhat percentage of materials used during the reporting period are recycled input materials?
2.\tProvide a breakdown of recycled input materials by:
o\tType (e.g., metals, plastics, paper, glass, others)
o\tWeight or volume
Sr.no.\tMaterial / component\tTotal recycled input used (unit)\tTotal input material used (unit)\t% recycled input (calculated)\tSource / supplier declaration\tMethod / estimation notes\tEvidence attached
1\t\t\t\t\t\t\t

3.\tHow does the organization track and monitor recycled input content in production?
4.\tWhat policies or initiatives support the increase of recycled input use?
5.\tWhat challenges are faced in sourcing recycled input materials?
GRI 301-3: Reclaimed products and their packaging materials
1.\tWhat percentage and/or weight of products sold were reclaimed at the end of their useful life?
2.\tWhat percentage and/or weight of packaging materials sold were reclaimed?
Sr.no.\tProduct or packaging type\tWeight reclaimed (unit)\t% of units sold reclaimed\tRecovery route (reused / recycled / energy recovery / landfill)\tReuse rate / Recycle rate (%)\tChannels (take-back / retailers / third parties)\tEvidence attached
1\t\t\t\t\t\t\t

3.\tProvide details of systems or processes used to facilitate product and packaging reclamation (e.g., take-back schemes, reverse logistics).
4.\tHow are reclaimed products and packaging materials managed (reuse, recycling, disposal)?
5.\tWhat percentage of reclaimed products and packaging materials were:
a.\tReused
b.\tRecycled
c.\tSafely disposed
6.\tWhat initiatives are in place to increase product and packaging reclamation rates in the future?
GRI 302: Energy (2016)
Topic management disclosures
1.\tDo you have a formal Energy / Energy Efficiency / Energy Management Policy? Provide title, approval authority, date and version.
2.\tDoes the policy commit to reduce absolute energy consumption or energy intensity (or both)? State targets, baselines and target years.
3.\tDoes the organisation publicly disclose its energy commitments (e.g., in sustainability report, website)? Provide links or page refs.
4.\tWhich governance body has oversight of energy policy and performance (Board / Sustainability Committee / Operations Committee)? Provide TOR or minute refs.
5.\tWho has executive responsibility for energy (role/title) and who are the operational owners at site / plant level? Provide org chart excerpt.
6.\tHow often is energy performance reported to senior management / the Board (format and frequency)?
7.\tHow are energy-related risks and opportunities identified and prioritized (energy security, price volatility, regulatory risk, physical risks)? Attach risk register extract.
8.\tWhich business units, sites or processes are material for energy reporting and why (list sites and rationale)?
9.\tDo you operate an Energy Management System (e.g., ISO 50001) or equivalent? If yes, list certified sites, scope and certificate dates.
10.\tDescribe internal procedures for energy planning, control, measurement and continuous improvement (e.g., M&V protocols).
11.\tWhat energy data do you collect and how (metering, invoices, fuel logs, telemetry)? Give the systems used (EMS, ERP, spreadsheets).
12.\tWhat is your organisational and operational boundary for energy reporting (which subsidiaries, JV treatment, leased assets, outsourced operations included/excluded)?
13.\tWhat units and conversion factors are used (kWh, GJ, litres, conversion factors source and date)? Provide master conversion file reference.
14.\tDescribe estimation methods used where metered data is not available (sampling, engineering estimates). Provide uncertainty or confidence ranges.
15.\tWhat internal controls ensure energy data accuracy (e.g., meter calibration, receive-to-ledger reconciliations, segregation of duties)?
16.\tHas energy data been internally or externally assured? If yes, provide scope, level (limited/reasonable) and assurance statement reference.
17.\tDescribe training programmes and awareness campaigns on energy efficiency for operations, engineering and facilities teams. Provide completion rates.
18.\tAre energy performance objectives included in KPIs / incentive schemes for relevant staff? Provide details.
19.\tDescribe procurement of energy: grid electricity, purchased heat/steam, fuels (diesel, gas, coal), and purchased renewable energy (RECs/GOs/PPA). Provide annual quantities and contractual types.
20.\tDo you have on-site generation (solar, wind, CHP, biomass)? Provide capacity, annual generation and ownership.
21.\tDescribe renewable energy procurement strategy (PPAs, RECs, green tariffs) and any targets for renewable share.
22.\tHow is fleet fuel use and transport energy managed and measured (fuel cards, telematics, route optimisation)?
23.\tAre energy impacts considered in product design and service delivery (e.g., product energy efficiency, low-energy modes)?
24.\tList energy reduction projects during the reporting period (e.g., LED retrofit, compressed air leak reduction, process efficiency upgrades). For each, provide baseline, measured savings, CAPEX and payback.
25.\tHow are projects prioritized (NPV, payback, carbon reduction, operational priority)?
Topic disclocures
302-1: Energy consumption within the organization
1.\tProvide total annual energy consumption within the organization broken down by energy source (e.g., grid electricity, natural gas, diesel, gasoline, LPG, coal, fuel oil, biomass, other). Indicate units and conversion to GJ (if used).
2.\tFor each energy source indicate: whether it is direct (company-owned/operated combustion / Scope 1) or indirect purchased energy (Scope 2) / on-site generation used onsite / energy sold.
3.\tProvide energy consumed that is sold to third parties (if any) separately.
4.\tProvide quantity of renewable energy generated on-site and purchased (specify RECs/GOs or PPA volumes separately).
Sr. no\tEnergy source / carrier\tDirect / Indirect / On-site Gen / Sold\tUnit (kWh / litres / GJ)\tQuantity (during reporting period)\tQuantity (GJ)\tIs the source renewable? (Yes/No)\tData source / evidence
\t\t\t\t\t\t\t
\t\t\t\t\t\t\t
\t\t\t\t\t\t\t
\t\t\t\t\t\t\t

5. State the total energy consumption (sum) in reporting currency units and in GJ.
6. Provide year-on-year change (%) and explanation for major drivers (production volume changes, new sites, divestments, fuel switching, weather).
7. State whether location-based and market-based Scope 2 are reported; provide both values if available and describe method.
8. Provide conversion factors used (source & year).
302-2: Energy consumption outside the organization
1.\tWhich categories of outside energy consumption do you collect (e.g., contract manufacturing, downstream distribution, franchised operations, customer use of sold products)? Provide list and rationale.
2.\tFor each category provide the energy consumption (unit & value) and the method of data collection (supplier declaration, modelled estimate, sample measurement).
3.\tState major assumptions and confidence level (e.g., % of suppliers responding; estimation approach).
Sr.no\tCategory (e.g., contract manufacturers / customer use)\tBoundary (which entities/regions)\tUnit\tEnergy quantity (reporting period)\tData source / method\tConfidence / notes
\t\t\t\t\t\t
\t\t\t\t\t\t
\t\t\t\t\t\t
302-3: Energy intensity
1.\tWhich energy intensity metrics does the organisation report (examples: kWh / unit produced; GJ / tonne product; kWh / revenue; GJ / FTE)? State chosen numerator and denominator and rationale.
2.\tProvide baseline year, baseline intensity value, current reporting period intensity and % change.
3.\tAre intensity values normalised for weather, production mix or other factors? If yes, state method.
Metric code\tIntensity metric (numerator/denominator)\tBaseline year\tBaseline value\tReporting period value\t% change\tNormalisation applied? (Yes/No)\tNotes / method
\t\t\t\t\t\t\t
\t\t\t\t\t\t\t

302-4: Reduction of energy consumption
1.\tProvide the absolute energy reductions achieved in the reporting period (in GJ) and the relative change (%) compared to baseline. Explain what portion of the change is due to efficiency measures vs. structural factors (production, acquisitions/divestments).
2.\tFor each material energy saving project implemented during the reporting period, provide: project name, description, baseline consumption, post-implementation consumption, annual energy saved (GJ), CAPEX, OPEX change, payback (years), and verification method.
3.\tWhat cumulative energy savings have been realised since baseline? Provide a list of top projects and outcomes.
4.\tDescribe measurement & verification (M&V) approach used to quantify savings (IPMVP, engineering calculations, metered before/after).
Sr.no.\tProject name\tSite / BU\tDescription\tBaseline energy (GJ / kWh)\tPost-imp energy (GJ)\tAnnual savings (GJ)\tCAPEX\tPayback (yrs)\tVerification method / evidence
\t\t\t\t\t\t\t\t\t
5.\tTotal energy saved this period (GJ):
6.\t% of target achieved:
7.\tReasons for under/over performance:
302-5: Reductions in energy requirements of products and services
1.\tDescribe any product / service improvements implemented during the reporting period that reduce energy requirements for the customer or during product use (provide examples).
2.\tFor each product improvement provide: product name, baseline energy use per unit (kWh/unit or GJ/unit), improved energy use per unit, units sold / deployed, estimated annual aggregate energy reduction. Provide method and assumptions.
3.\tDo you provide product energy labels, energy performance testing or customer guidance to reduce energy use? Provide examples and evidence.
4.\tHow are lifecycle energy impacts considered in product design (LCA studies, eco-design checks)? Provide references.
Sr.no. \tProduct / Service\tBaseline energy use per unit (kWh/GJ)\tPost-improvement use per unit\tUnits sold / deployed\tAnnual energy saved per unit\tTotal estimated annual savings (GJ)\tMethod / evidence
\t\t\t\t\t\t\t

...`;
}

// Comprehensive management questions for GRI 407-418 standards
const griManagementTemplates = {
    'gri-407-management': [
        {
            id: 'gri-407-mgmt-1',
            question: 'What policies/commitments cover freedom of association, collective bargaining, non-retaliation, non-interference/neutrality, and access to worker representatives? Include any commitments to provide alternative forms of worker representation where legal restrictions exist.',
            type: 'table',
            tableHeaders: ['Policy/Commitment', 'Scope (Global/Region/Site)', 'Applies to (FT/PT/Temp/Other Workers*)', 'Public? (Y/N)', 'Owner (Role)', 'Last Updated', 'Link/Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-mgmt-2',
            question: 'How are these policies communicated to workers and managers (onboarding, handbook, intranet, postings, town halls)? In which languages?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-mgmt-3',
            question: 'Do your policies align with applicable laws across all locations, and how do you operate where local law limits freedom of association or collective bargaining?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-mgmt-4',
            question: 'Who is accountable for freedom of association and collective bargaining (Board/committee, executive, HR/ER, site leaders)?',
            type: 'table',
            tableHeaders: ['Responsibility Area', 'Executive Oversight', 'Day-to-Day Owner', 'Worker Rep/Union Interface', 'Review Frequency'],
            tableRows: [
                ['Policy & compliance', '', '', '', ''],
                ['Engagement with unions/works councils', '', '', '', ''],
                ['Change consultation (notice & dialogue)', '', '', '', ''],
                ['Dispute prevention/resolution', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-407-mgmt-5',
            question: 'List existing worker representation bodies by site (unions, works councils, employee committees).',
            type: 'table',
            tableHeaders: ['Country/Site', 'Body Type', 'Coverage of Site Workforce (%)', 'Meeting Frequency', 'Contact/Agreement IDs'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-mgmt-6',
            question: 'How do you identify and assess operations at risk for restrictions to freedom of association/collective bargaining (e.g., country legal context, EPZs/SEZs, migrant/agency labor, security presence, prior allegations)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-mgmt-7',
            question: 'What controls prevent interference (e.g., neutrality instructions to management, access for organizers/representatives, no-captive-audience policy, posting of rights, manager do/don\'t guidance)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-mgmt-8',
            question: 'Describe remedy/escalation for alleged interference (rapid response protocol, independent investigation, reinstatement/back pay, public correction, supplier consequences).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-mgmt-9',
            question: 'What training is provided to managers, HR, security, procurement, and supervisors on lawful organizing rights, good-faith bargaining, and non-retaliation?',
            type: 'table',
            tableHeaders: ['Program', 'Audience', 'Mandatory (Y/N)', 'Participants (#)', 'Completion Rate (%)', 'Evidence (LMS/Record ID)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-mgmt-10',
            question: 'Which channels can workers use to raise concerns related to association/bargaining (HRBP, hotline, union/works council, ombudsperson)? Are they anonymous, 24/7, multilingual?',
            type: 'table',
            tableHeaders: ['Channel', 'Anonymous (Y/N)', '24/7 (Y/N)', 'Languages', 'Access (Phone/Web/App/In-person)', 'Available to (Emp/Other Workers)', 'Non-retaliation Controls'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-mgmt-11',
            question: 'How do you monitor for and address retaliation (post-case checks, transfers, terminations, discriminatory scheduling)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-mgmt-12',
            question: 'Provide coverage of employees by CBAs by country/site.',
            type: 'table',
            tableHeaders: ['Country/Site', 'Avg Headcount', 'Employees Covered by CBA (#)', 'Coverage (%)', 'Main CBA Name/ID', 'Expiry/Renewal Date'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-mgmt-13',
            question: 'List any CBA clauses that exceed legal minimums on consultation, notice periods, or dispute resolution.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-mgmt-14',
            question: 'How are freedom of association and collective bargaining expectations embedded in supplier management (code of conduct clauses, pre-qualification, audits, worker interviews, grievance access, corrective action plans, responsible exit)?',
            type: 'table',
            tableHeaders: ['Supplier Tier (1/2/3)', 'Mechanism (Pre-qual/Audit/Assessment)', 'FOA/CB Criteria Applied (Y/N)', '% Coverage of Spend', 'Corrective Action Protocol', 'Termination/Responsible Exit Policy'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-mgmt-15',
            question: 'Provide sourcing geographies or categories with elevated FOA/CB risk and your mitigation approach.',
            type: 'table',
            tableHeaders: ['Country/Category', 'Risk Drivers (Legal/Practice/Other)', 'Workers Affected (Est.)', 'Controls in Place', 'Open CAPs (#)', 'Closure Rate (%)', 'Notes'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-mgmt-16',
            question: 'List current targets (e.g., 100% managers trained in high-risk sites; 100% high-risk suppliers assessed; ≥95% on-time consultation per CBA; zero substantiated interference cases).',
            type: 'table',
            tableHeaders: ['Topic', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Owner', 'Status (On Track/At Risk)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-mgmt-17',
            question: 'Provide your monitoring dashboard.',
            type: 'table',
            tableHeaders: ['KPI', 'Definition', 'FY (Prior)', 'FY (Current)', 'Trend (↑/↓/→)', 'Corrective/Preventive Actions'],
            tableRows: [
                ['% employees covered by CBA/rep bodies', 'Covered ÷ total employees', '', '', '', ''],
                ['High-risk operations assessed (%)', 'Assessed high-risk ops ÷ identified high-risk ops', '', '', '', ''],
                ['High-risk suppliers assessed (%)', 'Assessed high-risk suppliers ÷ identified high-risk suppliers', '', '', '', ''],
                ['Substantiated interference cases (#)', 'Count', '', '', '', ''],
                ['CAP closure rate at suppliers (%)', 'CAPs closed ÷ CAPs due', '', '', '', '']
            ],
            answer: []
        }
    ],
    'gri-408-management': [
        {
            id: 'gri-408-mgmt-1',
            question: 'What policies and public commitments does the organisation have on child labour, minimum age, young workers, hazardous work, and non-retaliation? Complete the policy register:',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Scope (Global/Region/Site)', 'Applies to (Employees/Other workers/Suppliers/Applicants)', 'Public? (Y/N)', 'Owner (Role)', 'Last updated', 'Link / Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-408-mgmt-2',
            question: 'Does the organisation align its policy with international standards (e.g., ILO Conventions) and local law regarding minimum age and hazardous work?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-3',
            question: 'State the definitions used for the following terms in your reporting (and confirm if they differ from prior year): • Minimum age for employment (legal): ______ • Minimum age for hazardous work (legal): ______ • Young workers (age band used): ______ • "Other workers" definition (contractors, agency, seasonal): ______',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-4',
            question: 'Who is accountable for preventing child labour (Board/Executive/HR/Supply Chain/Compliance)? Provide names/roles and review cadence:',
            type: 'table',
            tableHeaders: ['Responsibility area', 'Executive oversight', 'Day-to-day owner', 'Supporting functions', 'Review frequency'],
            tableRows: [
                ['Child labour policy & compliance', '', '', '', ''],
                ['Supplier management & sourcing', '', '', '', ''],
                ['Recruitment & age verification', '', '', '', ''],
                ['Case management & remediation', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-408-mgmt-5',
            question: 'Describe how you identify operations / suppliers / recruitment channels at risk of child labour (screening criteria, desk research, audits, worker interviews, community mapping, grievance data).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-6',
            question: 'Complete the risk register entry template (add rows as needed):',
            type: 'table',
            tableHeaders: ['Risk / Exposure', 'Location / Unit / Supplier', 'Root causes (poverty, informal labour, recruitment agent, migration, weak law)', 'Worker groups affected', 'Likelihood (L/M/H)', 'Severity (L/M/H)', 'Controls in place', 'Residual risk'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-408-mgmt-7',
            question: 'How often are risk assessments updated for: (a) operations, (b) suppliers, (c) recruitment sources?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-8',
            question: 'Describe pre-qualification requirements and contractual clauses on child labour for suppliers, and list the supplier tiers covered. Complete supplier due-diligence coverage table:',
            type: 'table',
            tableHeaders: ['Supplier tier (1/2/3)', '# suppliers (active)', '# assessed for child-labour risk (this period)', '% assessed', 'Assessment method (audit/self-assessment/desk)'],
            tableRows: [
                ['Tier 1', '', '', '', ''],
                ['Tier 2', '', '', '', ''],
                ['Tier 3+', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-408-mgmt-9',
            question: 'What corrective action protocol (CAP) do you use when child labour is suspected/found in a supplier (steps, deadlines, monitors, escalation, responsible owner)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-10',
            question: 'What measures are in place at hiring and on-site to verify age (IDs checked, birth certificate, school records, neutral third-party verification, digital ID checks)? Describe how you protect privacy and avoid exclusion of lawful young workers. Provide the age verification compliance table:',
            type: 'table',
            tableHeaders: ['Site / Recruitment Channel', '# Hires (reporting period)', '# Hires verified for age (ID check)', '% Verified', 'Method used', 'Notes (gaps / issues)'],
            tableRows: [
                ['Site A', '', '', '', '', ''],
                ['Site B', '', '', '', '', ''],
                ['Agency hires', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-408-mgmt-11',
            question: 'How do you treat young workers who are legally permitted to work (e.g., light work, restricted hours, training)? Describe protections and monitoring.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-12',
            question: 'Describe your child-labour remediation protocol (rescue/resolution, guardian/authority engagement, temporary shelter/financial support, education placement, family support, monitoring). Include who leads and typical timelines.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-13',
            question: 'Provide anonymized summary examples (aggregate) of remediation during the reporting period:',
            type: 'table',
            tableHeaders: ['Case ID (anonymized)', 'Where found (operation/supplier)', 'Age of child (approx)', 'Action taken (immediate & long-term)', 'Responsible orgs/partners', 'Status (resolved/ongoing)', 'Lessons learned'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-408-mgmt-14',
            question: 'Which external stakeholders do you engage with on child labour issues (government labour inspectors, ILO/NGOs, community organisations, multi-stakeholder initiatives)? Describe the type of engagement (training, referrals, joint remediation).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-15',
            question: 'What training do you provide to site managers, HR, procurement, security and suppliers on child labour risks, detection and reporting? Provide coverage and frequency.',
            type: 'table',
            tableHeaders: ['Program', 'Audience', 'Mandatory (Y/N)', '# trained (reporting period)', 'Frequency', 'Evidence (LMS / sign-in sheet)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-408-mgmt-16',
            question: 'How are workers and communities made aware of the organisation\'s child labour policy and grievance channels (posters, community meetings, supplier training, leaflets, hotline)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-17',
            question: 'What channels exist for reporting child labour concerns (hotline, supervisor, supplier helpline, community liaison)? Are they accessible, multilingual and safe for children/communities?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-408-mgmt-18',
            question: 'Provide grievance metrics (child-labour related) for the reporting period:',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes'],
            tableRows: [
                ['Reports received alleging child labour', '', ''],
                ['Reports substantiated', '', ''],
                ['Reports under investigation at period end', '', ''],
                ['Reports referred to authorities/NGOs', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-408-mgmt-19',
            question: 'What specific targets does your organisation set on child labour (e.g., 100% suppliers assessed in high-risk countries; 0 children working in operations; timely remediation within X days)? Provide status.',
            type: 'table',
            tableHeaders: ['Target', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Owner', 'Status (On Track/At Risk)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-408-mgmt-20',
            question: 'What KPIs are on your OHS/CSR/Human Rights dashboard to track child labour risk and remediation? Provide values for prior and current year.',
            type: 'table',
            tableHeaders: ['KPI', 'Definition', 'FY (Prior)', 'FY (Current)', 'Trend (↑/↓/→)', 'Actions'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        }
    ],
    'gri-409-management': [
        {
            id: 'gri-409-mgmt-1',
            question: 'What policy statements, codes of conduct or public commitments does the organization have on forced or compulsory labour (including prohibition of slavery, debt bondage, deceptive recruitment, retention of identity documents, restrictions on movement, and coercion)?',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Scope (Global/Region/Site)', 'Applies to (Employees/Other workers/Suppliers/Agents)', 'Public? (Y/N)', 'Owner (Role)', 'Last updated', 'Link/Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-409-mgmt-2',
            question: 'Does the policy explicitly prohibit the charging of recruitment fees to workers, retention of identity documents, requiring deposits, or withholding wages?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-3',
            question: 'Does the organization adopt international standards (e.g., ILO Fundamental Conventions) or national laws as the benchmark for its policy? If yes, list.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-4',
            question: 'Who is accountable for forced-labour prevention and remediation (Board/Executive/Legal/HR/Procurement/Supply Chain/Human Rights team)? Provide names/roles and review cadence.',
            type: 'table',
            tableHeaders: ['Responsibility area', 'Executive oversight', 'Day-to-day owner', 'Supporting functions', 'Review frequency'],
            tableRows: [
                ['Policy & legal alignment', '', '', '', ''],
                ['Recruitment & HR compliance', '', '', '', ''],
                ['Supplier management & procurement', '', '', '', ''],
                ['Case management & remediation', '', '', '', ''],
                ['Monitoring & reporting', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-mgmt-5',
            question: 'How do you identify operations, sourcing geographies, recruitment channels, and supplier categories at risk of forced labour? Describe criteria, data sources (hotline, audits, community reports), and frequency of assessment.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-6',
            question: 'Complete the risk register template for forced-labour risks (add rows as needed):',
            type: 'table',
            tableHeaders: ['Risk / Exposure', 'Location / Unit / Supplier', 'Root causes (e.g., poverty, informal labour, agent abuse, migration)', 'Workers affected', 'Likelihood (L/M/H)', 'Severity (L/M/H)', 'Controls in place', 'Residual risk'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-409-mgmt-7',
            question: 'How often are risk assessments updated for: (a) operations, (b) direct suppliers (tier 1), (c) upstream suppliers (tier 2+), (d) recruitment channels?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-8',
            question: 'Describe controls in your direct recruitment and indirect (agency) recruitment channels: vetting of recruiters, written contracts in worker\'s language, pre-departure briefings, employment terms transparency, and verification of no-fee policy.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-9',
            question: 'Provide the recruitment verification table:',
            type: 'table',
            tableHeaders: ['Recruitment channel (Direct/Agency/Third-party)', '# Hires (period)', '% with written contract prior to departure', '% contracts in worker language', 'Recruiter vetting performed (Y/N)', 'Notes'],
            tableRows: [
                ['Direct hires', '', '', '', '', ''],
                ['Agency hires', '', '', '', '', ''],
                ['Migrant recruitment', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-mgmt-10',
            question: 'Do employment contracts allow for freedom of movement (no unreasonable mobility restrictions) and explicitly state the worker\'s right to leave?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-11',
            question: 'What is your policy and practice on retention of passports/ID by employer or recruiter? Describe any permitted exceptions and safeguards (voluntary written consent, secure storage, easy access, copies only).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-12',
            question: 'Provide the identity-document control table:',
            type: 'table',
            tableHeaders: ['Site / Country', 'Is retention of worker documents allowed? (Y/N)', '# workers with employer-held documents at period end', 'Safeguards in place (secure vault, consent log, retrieval process)', 'Notes'],
            tableRows: [
                ['Site A', '', '', '', ''],
                ['Site B', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-mgmt-13',
            question: 'Describe policies/practices regarding freedom of movement (no forced confinement, freedom to leave the workplace / accommodation, access to transport and communication). How are violations detected and remedied?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-14',
            question: 'How does payroll practice prevent wage withholding and unlawful deductions (timely pay, pay slips in worker language, independent payroll audits)? Describe controls for temporary deductions (loans) and lawful garnishments.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-15',
            question: 'Provide the payroll compliance table:',
            type: 'table',
            tableHeaders: ['Country/Site', 'Payroll frequency', '% workers on payroll vs cash', '% workers with pay slips (Y/N)', 'Common deductions (list)', 'Instances of unlawful withholding detected (No.)'],
            tableRows: [
                ['Country A', '', '', '', '', ''],
                ['Country B', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-mgmt-16',
            question: 'Does the organization or its suppliers charge recruitment fees to workers, or allow recruiters/agents to charge fees? Describe the policy and how you ensure the "employer pays" principle.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-17',
            question: 'Provide recruitment fee metrics (direct hires and supplier/agency hires).',
            type: 'table',
            tableHeaders: ['Channel', '# workers (period)', '# who paid recruitment fees (self-reported)', 'Avg fee paid (local currency)', '% reimbursed by employer/supplier', 'Action taken'],
            tableRows: [
                ['Direct hires', '', '', '', '', ''],
                ['Agency hires', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-mgmt-18',
            question: 'Describe your management of labor intermediaries and agency workers (agreements, auditing, pass-through obligations, payroll responsibility, grievance access).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-19',
            question: 'Provide the agency worker oversight table.',
            type: 'table',
            tableHeaders: ['Agency / Intermediary', '# workers supplied (period)', 'Agreement in place (Y/N)', 'Audited this period (Y/N)', 'Issues found (Y/N)', 'Remediation/CAP status'],
            tableRows: [
                ['Agency 1', '', '', '', '', ''],
                ['Agency 2', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-mgmt-20',
            question: 'How are forced-labour risks managed in supplier selection and contracting (code of conduct clauses, pre-qualification, audits, corrective action plans, termination clauses)? Provide clause examples or references.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-21',
            question: 'Provide supplier assessment coverage.',
            type: 'table',
            tableHeaders: ['Supplier tier', '# active suppliers', '# assessed for forced-labour risk (period)', '% assessed', 'Assessment method (audit/self-assessment/desk)', '# found at risk', '# with CAPs'],
            tableRows: [
                ['Tier 1', '', '', '', '', '', ''],
                ['Tier 2', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-mgmt-22',
            question: 'What training/awareness programs exist for recruitment agents, HR, procurement, site managers, security, and suppliers on forced-labour indicators and prevention? Provide coverage and frequency.',
            type: 'table',
            tableHeaders: ['Program', 'Audience', 'Mandatory (Y/N)', '# trained (period)', 'Frequency', 'Evidence (LMS/att sign-in)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-409-mgmt-23',
            question: 'What worker- and community-facing channels exist to report forced-labour concerns (hotline, local liaison, NGO partners, grievance boxes, translator access)? Are they accessible, multilingual, anonymous, and safe for vulnerable workers (migrants, children)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-24',
            question: 'Provide grievance & case-management metrics for the reporting period.',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes'],
            tableRows: [
                ['Reports alleging forced/compulsory labour received', '', ''],
                ['Reports substantiated after investigation', '', ''],
                ['Reports under investigation at year-end', '', ''],
                ['Reports referred to authorities/NGOs', '', ''],
                ['Cases with remediation completed', '', ''],
                ['Cases with ongoing remediation / monitoring', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-mgmt-25',
            question: 'Describe your victim-centred remediation approach (safety, immediate separation from abusive conditions, financial relief, return/placement, medical/psychosocial support, legal aid, cooperation with authorities, protection from retaliation).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-26',
            question: 'Do you have an approach to responsible exit from suppliers where forced labour is found (short-term suspension vs. termination, support for workers to secure alternative livelihoods)? Describe.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-mgmt-27',
            question: 'List current targets related to forced-labour prevention (e.g., 100% high-risk suppliers assessed; 0 cases of passport retention; reimbursement of recruitment fees within X days). Provide status.',
            type: 'table',
            tableHeaders: ['Target', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Owner', 'Status (On Track/At Risk)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-409-mgmt-28',
            question: 'How do you monitor performance (dashboards, KPI updates, Board reporting, third-party assurance)? Provide the monitoring dashboard entries.',
            type: 'table',
            tableHeaders: ['KPI', 'Definition', 'FY (Prior)', 'FY (Current)', 'Trend (↑/↓/→)', 'Corrective Action'],
            tableRows: [
                ['% suppliers assessed (high-risk)', '', '', '', '', ''],
                ['% migrant workers with employer-held docs', '', '', '', '', ''],
                ['# substantiated forced-labour cases', '', '', '', '', ''],
                ['Recruitment fee reimbursement rate', '', '', '', '', '']
            ],
            answer: []
        }
    ],
    'gri-410-management': [
        {
            id: 'gri-410-mgmt-1',
            question: 'What policy(ies) or public commitments govern security practices (e.g., use of force, rules of engagement, human rights, non-retaliation, interaction with communities and public authorities)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-2',
            question: 'Complete the policy register:',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Scope (Global/Region/Site)', 'Applies to (Employees/Contractors/Other)', 'Public? (Y/N)', 'Owner (Role)', 'Last updated', 'Link / Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-410-mgmt-3',
            question: 'In which languages are security policies and employee/contractor-facing short guides available? How are they communicated (induction, pocket cards, posters, digital)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-4',
            question: 'Who is accountable for security policy and oversight (Board/Executive/Head of Security/Regional Security Leads)? Who approves ROE/ROE-adjacent policies?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-5',
            question: 'Provide the governance table:',
            type: 'table',
            tableHeaders: ['Responsibility area', 'Executive oversight', 'Day-to-day owner', 'Supporting functions', 'Review cadence'],
            tableRows: [
                ['Security policy & ROE', '', '', '', ''],
                ['Vetting & recruitment of security personnel', '', '', '', ''],
                ['Contractor management & procurement', '', '', '', ''],
                ['Incident investigation & discipline', '', '', '', ''],
                ['Community relations / public authority liaison', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-410-mgmt-6',
            question: 'How do you identify sites/operations/activities with elevated security risks (e.g., remote sites, extractive operations, protests, high-crime areas, political instability)? Describe methodology and frequency.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-7',
            question: 'Do you conduct human-rights-focused security impact assessments (HR-SIAs) or integrate human-rights due diligence for security arrangements?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-8',
            question: 'Do you have formal Rules of Engagement (ROE) / Use of Force (UoF) policy? Provide the title and version.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-9',
            question: 'Are weapons permitted for security personnel? If yes, specify types and the formal rules governing carriage, storage, use, and escalation of force.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-10',
            question: 'Complete the weapons & UoF table:',
            type: 'table',
            tableHeaders: ['Site / Country', 'Weapons permitted? (Y/N)', 'Types permitted (firearms/less-lethal/knives)', 'Storage & control measures', 'Conditions for use (explicit)', 'Oversight / Authorisation process'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-410-mgmt-11',
            question: 'Are there documented de-escalation and minimum-force protocols? Are those protocols integrated into contractor agreements?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-12',
            question: 'Describe vetting checks for security personnel (criminal-record checks, identity checks, references, prior conduct, human-rights checks). Are checks different for employees vs contractors?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-13',
            question: 'Do you screen security suppliers for past human-rights abuses or link to sanctions lists/negative media screening? Describe the process.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-14',
            question: 'What mandatory training is required for security personnel (human-rights, ROE, non-discrimination, gender sensitivity, crowd management, use of force, first aid)? Provide course names and mandatory/optional status.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-15',
            question: 'Complete the training table (by personnel type):',
            type: 'table',
            tableHeaders: ['Training program', 'Audience (employees/contractors)', 'Mandatory (Y/N)', 'Completions (#)', 'Completion rate (%)', 'Avg hours per person', 'Provider (internal/external)', 'Last delivery date'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-410-mgmt-16',
            question: 'How are training outcomes assessed (tests, scenario drills, observations, certification)? Describe re-training cadence and record retention.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-17',
            question: 'Describe how contractors are procured and managed (contract clauses on ROE/UoF, human-rights clauses, monitoring, right to audit, sanctions). Attach standard clause text or reference.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-18',
            question: 'Provide the contractor oversight table:',
            type: 'table',
            tableHeaders: ['Contractor name (or anonymized ID)', 'Tier (local/regional/global)', '# personnel supplied', 'Contract includes ROE/UoF & HR clause (Y/N)', 'Audited this period (Y/N)', 'Non-conformities found (Y/N)', 'CAP status'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-410-mgmt-19',
            question: 'How do you ensure contractors\' supervisors receive the same training and oversight as direct security employees?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-20',
            question: 'What channels exist to report security-related concerns (grievance hotline, community liaison, incident report forms)? Are they accessible, anonymous, and multilingual?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-21',
            question: 'Provide incident & grievance metrics:',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes'],
            tableRows: [
                ['Security-related complaints received (period)', '', ''],
                ['Complaints substantiated', '', ''],
                ['Incidents involving use of force', '', ''],
                ['Incidents resulting in injury', '', ''],
                ['Incidents resulting in fatality', '', ''],
                ['Incidents referred to public authorities', '', ''],
                ['Incidents leading to contractor termination', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-410-mgmt-22',
            question: 'Describe investigation workflow and SLAs (intake → investigation → findings → remedy → follow-up). Who conducts investigations (internal security, HR, independent third-party)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-23',
            question: 'For substantiated incidents, describe remedies, disciplinary actions, and victim redress measures (medical, financial, reinstatement, community remediation). Provide anonymized examples in a table if available.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-24',
            question: 'Do you conduct internal/external audits of security practices (including human-rights elements)? Provide frequency and most recent findings summary.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-mgmt-25',
            question: 'Provide monitoring KPIs:',
            type: 'table',
            tableHeaders: ['KPI', 'Definition', 'FY (Prior)', 'FY (Current)', 'Trend (↑/↓/→)', 'Corrective actions'],
            tableRows: [
                ['% security personnel trained in HR/ROE', '# trained ÷ # on roster ×100', '', '', '', ''],
                ['Incidents involving force per 100 security personnel', '', '', '', '', ''],
                ['Complaints closed within SLA (%)', 'Closed on time ÷ closed', '', '', '', ''],
                ['Contractor audit closure rate (%)', 'CAPs closed ÷ CAPs opened', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-410-mgmt-26',
            question: 'Has any third party provided assurance on security-related human-rights adherence?',
            type: 'text',
            answer: ''
        }
    ],
    'gri-411-management': [
        {
            id: 'gri-411-mgmt-1',
            question: 'What policies, codes, or public commitments does the organisation have on Indigenous peoples\' rights, land & resource rights, Free, Prior and Informed Consent (FPIC), traditional knowledge protection, cultural heritage, non-discrimination, and benefit-sharing?',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Scope (Global/Region/Site)', 'Applies to (Ops/Suppliers/Partners)', 'Public? (Y/N)', 'Owner (Role)', 'Last updated', 'Link / Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-mgmt-2',
            question: 'Does the policy explicitly reference international standards (e.g., UNDRIP, ILO 169) or national legal requirements?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-3',
            question: 'How is the policy communicated to affected communities, employees, contractors and suppliers (languages, formats, outreach channels)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-4',
            question: 'Define the key terms your organisation uses for reporting: "Indigenous peoples," "traditional owners," "customary land," "FPIC," "traditional knowledge," "sacred sites," and "other workers." Indicate if definitions differ by country.',
            type: 'table',
            tableHeaders: ['Term', 'Definition used (be explicit)', 'Jurisdictional variations (if any)'],
            tableRows: [
                ['Indigenous peoples', '', ''],
                ['Traditional owners / custodians', '', ''],
                ['Customary land / tenure', '', ''],
                ['FPIC', '', ''],
                ['Traditional knowledge', '', ''],
                ['Sacred / culturally sensitive sites', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-411-mgmt-5',
            question: 'Who is accountable for Indigenous peoples\' rights across the organisation (Board, Executive, Community Relations/HSSEQ/Human Rights, Legal, Supply Chain)? Provide names/roles and review cadence.',
            type: 'table',
            tableHeaders: ['Responsibility area', 'Executive oversight', 'Day-to-day owner', 'Supporting functions', 'Review frequency'],
            tableRows: [
                ['Policy & legal alignment', '', '', '', ''],
                ['Community engagement & FPIC', '', '', '', ''],
                ['Land/tenure mapping & baseline', '', '', '', ''],
                ['Agreements & benefit sharing', '', '', '', ''],
                ['Grievance & remediation', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-411-mgmt-6',
            question: 'Describe how you identify operations, projects and suppliers with potential impacts on Indigenous peoples (desk review, social baseline, mapping, legal/title search, human-rights impact assessment, supplier screening).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-7',
            question: 'Complete the risk & impact register template for Indigenous rights:',
            type: 'table',
            tableHeaders: ['Risk / Impact', 'Operation/Supplier', 'Location', 'Likely severity (L/M/H)', 'Likelihood (L/M/H)', 'Affected community / peoples', 'Controls / mitigation in place', 'Residual risk'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-mgmt-8',
            question: 'Do you conduct FPIC assessments or equivalent consultation processes before activities that may affect Indigenous lands, resources or culture? If Yes, describe scope and methodology (who conducted it, documentation, consent vs agreement).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-9',
            question: 'How do you identify and map customary land, land-use rights, sacred sites, burial grounds and other culturally sensitive features? Describe external sources used (community maps, government cadastres, anthropological studies).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-10',
            question: 'What procedures are in place to avoid, minimise and mitigate impacts to culturally sensitive sites and traditional land uses (route planning, buffer zones, project redesign, access restrictions)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-11',
            question: 'Complete the cultural-heritage management table:',
            type: 'table',
            tableHeaders: ['Site / Operation', 'Indigenous group(s) involved', 'Known sensitive sites (Y/N)', 'Mitigation measures applied', 'Monitoring / steward body', 'Evidence / Doc ID'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-mgmt-12',
            question: 'List current formal agreements with Indigenous peoples (MOUs, land-use agreements, access agreements, benefit-sharing, employment & procurement commitments). Attach anonymized copies or IDs.',
            type: 'table',
            tableHeaders: ['Agreement ID / Name', 'Community / Peoples', 'Type (MOU/CBA/Access/Benefit-sharing)', 'Scope (land, resources, employment)', 'Start / Review / Expiry dates', 'Key commitments (summary)', 'Evidence / Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-mgmt-13',
            question: 'How are benefits tracked and reported (jobs, procurement spend, community development projects, royalties, training)? Provide metrics where available.',
            type: 'table',
            tableHeaders: ['Benefit type', 'Target / Commitment', 'FY (Prior)', 'FY (Current)', 'Evidence / Notes'],
            tableRows: [
                ['Local employment (# jobs)', '', '', '', ''],
                ['% procurement to Indigenous suppliers', '', '', '', ''],
                ['Community development spend (local currency)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-411-mgmt-14',
            question: 'What grievance channels are available to Indigenous peoples (community liaison officers, local grievance committees, culturally appropriate mechanisms, third-party ombudsperson)? Are they accessible in local languages and culturally appropriate?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-15',
            question: 'Provide grievance case metrics for the reporting period (aggregate, anonymized):',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes'],
            tableRows: [
                ['Indigenous-related grievances received', '', ''],
                ['Grievances substantiated', '', ''],
                ['Grievances pending at period end', '', ''],
                ['Average time to remedy (days)', '', ''],
                ['% grievances resolved to community satisfaction (if measured)', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-411-mgmt-16',
            question: 'Describe your remediation approach for substantiated harms affecting Indigenous peoples (restoration, compensation, access restoration, cultural remediation, public apology, joint monitoring). Who leads remediation and how do you ensure non-retaliation?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-17',
            question: 'How are Indigenous rights considered in supplier screening, codes of conduct and supplier audits (supplier questionnaires, site visits, clauses requiring FPIC/land-rights checks)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-18',
            question: 'Complete supplier screening coverage:',
            type: 'table',
            tableHeaders: ['Supplier tier', '# active suppliers', '# screened for Indigenous-rights risk (period)', '% screened', '# found at risk', '# with CAPs', 'Notes'],
            tableRows: [
                ['Tier 1', '', '', '', '', '', ''],
                ['Tier 2+', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-411-mgmt-19',
            question: 'What training is provided to staff and contractors on Indigenous rights, cultural awareness, respectful engagement, grievance handling, and FPIC? Provide coverage.',
            type: 'table',
            tableHeaders: ['Program', 'Audience', 'Mandatory (Y/N)', '# participants (period)', 'Completion rate (%)', 'Evidence / LMS ID'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-mgmt-20',
            question: 'Do you support Indigenous communities\' capacity-building (negotiation support, legal aid, mapping tools, enterprise development)? Provide examples and outcomes.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-21',
            question: 'List external stakeholders engaged on Indigenous rights (Indigenous organisations, elders, national bodies, NGOs, multistakeholder initiatives) and describe the form of engagement (partnership, advisory, funder, training).',
            type: 'table',
            tableHeaders: ['Partner', 'Type (NGO/Indigenous org/Gov/Other)', 'Purpose of engagement', 'Frequency', 'Evidence / Doc ID'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-mgmt-22',
            question: 'Describe any formal multi-stakeholder processes used for dispute resolution and monitoring (e.g., grievance panels, independent monitors, joint committees).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-mgmt-23',
            question: 'What targets or commitments relate to Indigenous peoples (e.g., 100% FPIC for new projects, % Indigenous procurement, local employment targets, no-undisturbed sacred sites)? Provide status.',
            type: 'table',
            tableHeaders: ['Topic', 'KPI', 'Baseline (FY__)', 'Target (FY__)', 'Owner', 'Status (On Track/At Risk)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-mgmt-24',
            question: 'Provide monitoring indicators and results (examples: % operations with documented community mapping; % agreements implemented; % grievances resolved; community satisfaction score).',
            type: 'table',
            tableHeaders: ['KPI', 'Definition', 'FY (Prior)', 'FY (Current)', 'Trend (↑/↓/→)', 'Corrective actions'],
            tableRows: [
                ['% projects with FPIC process completed', '', '', '', '', ''],
                ['% community grievances resolved within SLA', '', '', '', '', ''],
                ['Local employment (#/%)', '', '', '', '', ''],
                ['Procurement to Indigenous businesses (%)', '', '', '', '', '']
            ],
            answer: []
        }
    ],
    'gri-413-management': [
        {
            id: 'gri-413-mgmt-1',
            question: 'What policies, guidelines, or management systems does your organization use to manage local community engagement?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-2',
            question: 'Which operations, projects, or sites are included under this topic? Please list them with location and reason for inclusion.',
            type: 'table',
            tableHeaders: ['Operation / Project', 'Location', 'Reason for inclusion'],
            tableRows: [['', '', '']],
            answer: []
        },
        {
            id: 'gri-413-mgmt-3',
            question: 'Who is responsible for local community engagement at the corporate level? Please provide role/title and department.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-4',
            question: 'Who is responsible at the site/project level?',
            type: 'table',
            tableHeaders: ['Operation / Project', 'Contact Name & Role', 'Department', 'Responsibility', 'Reporting Frequency'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-413-mgmt-5',
            question: 'List internal policies and external commitments your organization follows related to local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-6',
            question: 'Do you have specific procedures for Indigenous Peoples or vulnerable groups? If yes, please describe.',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Internal / External', 'Scope / Notes'],
            tableRows: [['', '', '']],
            answer: []
        },
        {
            id: 'gri-413-mgmt-7',
            question: 'How do you identify and prioritize local stakeholder groups?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-8',
            question: 'For each operation, which engagement methods are used? (e.g., meetings, surveys, liaison officers)',
            type: 'table',
            tableHeaders: ['Operation', 'Stakeholder Groups', 'Engagement Methods', 'Frequency', 'Lead / Contact', 'Notes'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-413-mgmt-9',
            question: 'Describe how community impact assessments are conducted (method, frequency, responsible party).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-10',
            question: 'How do you determine if an impact is "significant"?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-11',
            question: 'Were FPIC (Free, Prior, Informed Consent) or equivalent procedures applied where required?',
            type: 'table',
            tableHeaders: ['Assessment Type', 'Date', 'Scope', 'Conducted by', 'Key Findings', 'Follow-up Actions'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-413-mgmt-12',
            question: 'Describe the grievance mechanisms available to local communities (channels, accessibility, confidentiality).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-13',
            question: 'How are grievances recorded, investigated, and resolved?',
            type: 'table',
            tableHeaders: ['Mechanism', 'Access Method', 'Operating Hours', 'Responsible Office', '# Received', '# Closed', 'Avg Resolution Time (days)'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-413-mgmt-14',
            question: 'Describe your community development strategy (objectives, criteria, expected outcomes).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-15',
            question: 'How do you avoid creating dependencies or negative effects?',
            type: 'table',
            tableHeaders: ['Programme Name', 'Start/End', 'Objective', 'Geographic Focus', 'Budget', 'Partner(s)', '# Beneficiaries'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-413-mgmt-16',
            question: 'List KPIs used to measure effectiveness of community engagement and programs.',
            type: 'table',
            tableHeaders: ['KPI', 'Definition', 'Baseline', 'Latest Value', 'Target', 'Data Source', 'Responsible'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-413-mgmt-17',
            question: 'How do you evaluate the effectiveness of your management approach? (Audits, reviews, etc.)',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-18',
            question: 'How are community risks integrated into enterprise risk management? Give an example.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-mgmt-19',
            question: 'Describe how mitigation hierarchy (avoid → minimize → restore → compensate) is applied.',
            type: 'text',
            answer: ''
        }
    ],
    'gri-414-management': [
        {
            id: 'gri-414-mgmt-1',
            question: 'Does your organization have a policy or commitment related to supplier social assessment (covering labor rights, human rights, health & safety, community impacts, etc.)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-mgmt-2',
            question: 'Please provide the title(s) of the policy, date of issue, and scope.',
            type: 'table',
            tableHeaders: ['Policy / Commitment Name', 'Year Issued', 'Scope (Local / Global / Specific Regions)', 'Supplier Categories Covered'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-414-mgmt-3',
            question: 'Who is responsible for managing supplier social assessments at corporate level?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-mgmt-4',
            question: 'Who is responsible at business unit or site level?',
            type: 'table',
            tableHeaders: ['Level', 'Role / Position', 'Department', 'Key Responsibilities'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-414-mgmt-5',
            question: 'Do you have a Supplier Code of Conduct or equivalent standard?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-mgmt-6',
            question: 'Which areas are covered? (tick as applicable)',
            type: 'table',
            tableHeaders: ['Area Covered', 'Yes/No', 'Notes'],
            tableRows: [
                ['Human Rights', '', ''],
                ['Child Labor', '', ''],
                ['Forced / Compulsory Labor', '', ''],
                ['Health & Safety', '', ''],
                ['Diversity & Non-discrimination', '', ''],
                ['Community Impacts', '', ''],
                ['Other (please specify)', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-414-mgmt-7',
            question: 'How do you identify suppliers at risk for social issues? (e.g., country risk, sector risk, past incidents)',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-mgmt-8',
            question: 'How often are suppliers screened for social risks?',
            type: 'table',
            tableHeaders: ['Risk Factor Considered', 'Method Used', 'Frequency', 'Responsible Party'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-414-mgmt-9',
            question: 'How do you communicate your expectations to suppliers (contracts, audits, training, workshops)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-mgmt-10',
            question: 'Do you provide training or capacity-building programs for suppliers on social issues?',
            type: 'table',
            tableHeaders: ['Program / Initiative', 'Year', 'Target Supplier Group', '# of Participants', 'Outcomes Achieved'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-414-mgmt-11',
            question: 'Do suppliers and workers in your supply chain have access to grievance mechanisms?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-mgmt-12',
            question: 'Please describe how grievances are received, investigated, and resolved.',
            type: 'table',
            tableHeaders: ['Mechanism', 'Accessible To (Suppliers / Workers / Both)', 'Mode (Hotline, Web, Email)', '# Grievances Received', '# Resolved', 'Avg Resolution Time (days)'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-414-mgmt-13',
            question: 'What KPIs do you track to evaluate effectiveness of supplier social assessment?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-mgmt-14',
            question: 'How are results reported to management and stakeholders?',
            type: 'table',
            tableHeaders: ['KPI', 'Baseline', 'Latest Value', 'Target', 'Reporting Frequency'],
            tableRows: [['', '', '', '', '']],
            answer: []
        }
    ],
    'gri-415-management': [
        {
            id: 'gri-415-mgmt-1',
            question: 'Does your organization have a policy or guideline on participation in public policy (e.g., lobbying, advocacy, donations)? Please provide the details in the table below.',
            type: 'table',
            tableHeaders: ['Policy / Commitment', 'Year Issued', 'Scope (Global / Regional / Local)', 'Key Provisions (e.g., political donations ban, lobbying limits)'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-415-mgmt-2',
            question: 'Who is responsible for overseeing activities related to public policy engagement?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-415-mgmt-3',
            question: 'At what level are decisions on political engagement and contributions made?',
            type: 'table',
            tableHeaders: ['Level', 'Role / Position', 'Department', 'Responsibilities'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-415-mgmt-4',
            question: 'Does your organization participate in public policy development or lobbying? If yes, please specify the methods used (tick all applicable):',
            type: 'table',
            tableHeaders: ['Engagement Method', 'Yes/No', 'Description'],
            tableRows: [
                ['Direct lobbying of policymakers', '', ''],
                ['Participation in industry/trade associations', '', ''],
                ['Participation in multi-stakeholder initiatives', '', ''],
                ['Public consultations or hearings', '', ''],
                ['Other (please specify)', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-415-mgmt-5',
            question: 'How does the organization monitor compliance with its public policy engagement policies?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-415-mgmt-6',
            question: 'Is information about political contributions and lobbying activities publicly disclosed?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-415-mgmt-7',
            question: 'If yes, where is it disclosed (annual report, sustainability report, website, regulatory filings)?',
            type: 'text',
            answer: ''
        }
    ],
    'gri-416-management': [
        {
            id: 'gri-416-mgmt-1',
            question: 'Do you have a formal policy covering customer health & safety (product safety, service safety, consumer protection)? If yes, provide policy title, version/date and short summary.',
            type: 'table',
            tableHeaders: ['Policy title', 'Version / Date', 'Scope (products/services/regions)', 'Short summary'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-416-mgmt-2',
            question: 'Who is accountable at executive/board level for customer health & safety? (role / title)',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-416-mgmt-3',
            question: 'Who has operational responsibility (product safety, quality, legal, compliance, R&D)? Provide contact role(s).',
            type: 'table',
            tableHeaders: ['Level (Board / Exec / BU)', 'Role / Title', 'Department', 'Key responsibilities'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-416-mgmt-4',
            question: 'Describe how health & safety is integrated into product/service design and development (e.g., safety-by-design, risk assessments, hazard analysis).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-416-mgmt-5',
            question: 'Which standard methods are used (e.g., FMEA, HAZOP, ISO standards)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-416-mgmt-6',
            question: 'At what development stages are safety checks conducted (prototype, pilot, pre-launch, post-launch)?',
            type: 'table',
            tableHeaders: ['Product / Service Category', 'Safety review stages applied (Y/N)', 'Methods used (FMEA/HAZOP/etc.)', 'Last review date', 'Responsible team'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-416-mgmt-7',
            question: 'Do you perform pre-market safety testing for products/services? If yes, specify lab/testing types used.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-416-mgmt-8',
            question: 'Do you use accredited third-party testing or certifications? Provide list.',
            type: 'table',
            tableHeaders: ['Product category', 'Test type (lab, clinical, field)', 'Lab / cert body', 'Accreditation status', 'Test date', 'Key outcome'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-416-mgmt-9',
            question: 'How do you ensure labels, warnings, instructions and safety information are accurate and understandable? (languages, literacy, pictograms)',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-416-mgmt-10',
            question: 'How are marketing claims substantiated (safety claims, "non-toxic", "safe for children")? Provide examples.',
            type: 'table',
            tableHeaders: ['Product / Service', 'Label / Instruction languages', 'Warnings included (Y/N)', 'Claim substantiation (document ref)'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-416-mgmt-11',
            question: 'Describe the post-market surveillance system (complaints intake, adverse event reporting, monitoring channels).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-416-mgmt-12',
            question: 'What is the standard timeframe to acknowledge and investigate a reported safety issue?',
            type: 'table',
            tableHeaders: ['Channel (call/email/web)', 'Responsible team', '# reports received (last 12 months)', 'Avg response time', 'Monitoring notes'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-416-mgmt-13',
            question: 'Describe your process for handling incidents that pose health/safety risks (investigation → root cause → corrective action → verification).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-416-mgmt-14',
            question: 'Do you have a formal recall procedure? If yes, summarise steps and typical timelines.',
            type: 'table',
            tableHeaders: ['Incident / Recall ID', 'Product / Service', 'Date detected', 'Trigger (complaint, test, regulator)', 'Immediate action taken', 'Recall initiated (Y/N)', 'Resolution date'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        }
    ],
    'gri-417-management': [
        {
            id: 'gri-417-mgmt-1',
            question: 'Does your organization have policies related to product and service information, marketing, and labeling practices? Please provide details in the table below:',
            type: 'table',
            tableHeaders: ['Policy / Guideline', 'Year Issued', 'Coverage (Global/Regional)', 'Key Provisions (e.g., accuracy, transparency, compliance with regulations)'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-417-mgmt-2',
            question: 'Who is responsible for ensuring compliance with marketing and labeling requirements? Please provide details:',
            type: 'table',
            tableHeaders: ['Level', 'Role / Position', 'Department', 'Responsibilities'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-417-mgmt-3',
            question: 'How does your organization ensure that product/service labeling complies with applicable laws, standards, and internal guidelines?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-417-mgmt-4',
            question: 'What mechanisms exist to monitor and review marketing communications (e.g., audits, approvals, external certifications)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-417-mgmt-5',
            question: 'Does your organization engage with customers, regulators, or consumer groups regarding marketing and labeling practices? If yes, please describe how.',
            type: 'text',
            answer: ''
        }
    ],
    'gri-418-management': [
        {
            id: 'gri-418-mgmt-1',
            question: 'Do you have a formal privacy / customer data protection policy? If yes, provide title, version/date, brief summary (1–2 lines) and whether it is publicly available.',
            type: 'table',
            tableHeaders: ['Policy title', 'Version / Date', 'Public (Y/N)', 'Short summary'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-2',
            question: 'Describe which customer data and touchpoints are in scope of this policy (e.g., CRM, e-commerce, mobile apps, call centres, IoT devices, marketing lists, support tickets).',
            type: 'table',
            tableHeaders: ['Data domain / System', 'Examples of customer data collected', 'In scope (Y/N)', 'Reason'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-3',
            question: 'Do you have a appointed Data Protection Officer (DPO) or equivalent? Provide role/title and contact (role-level).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-418-mgmt-4',
            question: 'Who is accountable at executive/board level for privacy? Who are operational owners?',
            type: 'table',
            tableHeaders: ['Level', 'Role / Title', 'Department', 'Main responsibilities'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-5',
            question: 'Which legal bases do you rely on to process customer data (consent, contract performance, legal obligation, legitimate interests, etc.)? Provide examples per data type.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-418-mgmt-6',
            question: 'Which privacy principles do you apply (e.g., purpose limitation, data minimization, accuracy, storage limitation, security, accountability)? For each principle, briefly state how it is operationalized.',
            type: 'table',
            tableHeaders: ['Principle', 'Operationalisation (short)', 'Responsible owner'],
            tableRows: [['', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-7',
            question: 'Provide a consolidated inventory of personal data categories you collect about customers.',
            type: 'table',
            tableHeaders: ['Data category ID', 'Data category (e.g., contact, ID, payment, behavioural)', 'Examples of fields', 'Sensitivity level (low/med/high)', 'Primary system', 'Purpose of processing', 'Retention period'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-8',
            question: 'How do you enable data subject rights (access, rectification, erasure ("right to be forgotten"), restriction, objection, portability)? Provide operational flow and SLAs.',
            type: 'table',
            tableHeaders: ['Right', 'How a request is received (channels)', 'SLA to respond', 'Responsible team', 'Verification steps'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-9',
            question: 'Where do you rely on consent as a legal basis for customer processing? (channels / data types)',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-418-mgmt-10',
            question: 'How is consent recorded and managed (consent registry, timestamps, versioning, withdrawal mechanism)?',
            type: 'table',
            tableHeaders: ['Channel / System', 'Data processed on consent', 'Consent capture method', 'Consent stored? (Y/N + location)', 'Withdrawal method'],
            tableRows: [['', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-11',
            question: 'List the technical and organisational security controls you apply to customer data (access controls, encryption at rest/in transit, pseudonymization, SIEM, monitoring, backups).',
            type: 'table',
            tableHeaders: ['Processor name', 'Country', 'Role (processor/controller)', 'Data types processed', 'Transfer mechanism (SCCs, adequacy, BCRs)', 'Last audit / assessment date', 'Notes'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-12',
            question: 'How do you ensure processors comply with your privacy/security requirements (contracts, audits, evidence)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-418-mgmt-13',
            question: 'Do you have an incident response / breach notification plan for customer data incidents? Summarise key timelines and responsibilities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-418-mgmt-14',
            question: 'How are privacy complaints recorded, investigated and remediated? Provide complaint workflow and SLAs.',
            type: 'table',
            tableHeaders: ['Complaint ID', 'Date received', 'Channel', 'Nature of complaint', 'Investigating owner', 'Outcome', 'Remedy provided', 'Time to close (days)'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-15',
            question: 'Do you provide privacy and security training for staff with access to customer data?',
            type: 'table',
            tableHeaders: ['Training name', 'Audience', 'Frequency', '# staff trained (last 12 months)', 'Completion rate (%)', 'Responsible L&D / Privacy'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-16',
            question: 'Do you conduct internal or external privacy/security audits? Provide most recent results summary.',
            type: 'table',
            tableHeaders: ['Audit ID', 'Type (internal / external)', 'Scope', 'Date', 'Key findings', 'Remediation status'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-mgmt-17',
            question: 'Provide the privacy/security KPIs you track (definition, baseline, latest value, target).',
            type: 'table',
            tableHeaders: ['KPI', 'Definition', 'Baseline (year)', 'Latest value', 'Target', 'Data source', 'Owner'],
            tableRows: [
                ['# substantiated privacy complaints (GRI 418-1)', 'Number of complaints found to be substantiated', '', '', '', '', ''],
                ['# confirmed data breaches affecting customers', '', '', '', '', '', ''],
                ['# customers affected by breaches', '', '', '', '', '', ''],
                ['# incidents resulting in regulatory notification', '', '', '', '', '', ''],
                ['# incidents resulting in fines / enforcement action', '', '', '', '', '', ''],
                ['Total financial impact (fines, remediation costs)', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-418-mgmt-18',
            question: 'Describe how privacy program changes are prioritized (risk-based, regulatory change, incidents).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-418-mgmt-19',
            question: 'Provide recent improvements implemented based on incidents, audits, or regulatory guidance.',
            type: 'text',
            answer: ''
        }
    ]
};

// Add topic disclosure questions for GRI 407-418
const griTopicDisclosures = {
    'gri-407-1': [
        {
            id: 'gri-407-1-q1',
            question: 'Define the methodology used to identify "at risk" operations/suppliers (screening criteria, data sources, thresholds).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-1-q2',
            question: 'Provide totals and coverage for operations.',
            type: 'table',
            tableHeaders: ['Metric (Operations)', 'Number', 'Notes'],
            tableRows: [
                ['Total operations in reporting scope', '', ''],
                ['Operations assessed for FOA/CB risk', '', ''],
                ['Operations identified as at risk', '', ''],
                ['Operations with mitigation plans implemented', '', ''],
                ['Operations with substantiated allegations this period', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-407-1-q3',
            question: 'List operations identified as at risk, the nature of risk, and actions taken.',
            type: 'table',
            tableHeaders: ['Operation/Site', 'Country', 'Risk Drivers (Law/Practice/Other)', 'Workers Affected (Est.)', 'Current Union/Rep Status', 'Mitigation (e.g., neutrality letter, access rules, training)', 'Status (Open/Closed)', 'Evidence/Doc ID'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-1-q4',
            question: 'Provide totals and coverage for suppliers.',
            type: 'table',
            tableHeaders: ['Metric (Suppliers)', 'Number', 'Notes'],
            tableRows: [
                ['Total active suppliers', '', ''],
                ['Suppliers assessed for FOA/CB risk (this period)', '', ''],
                ['Suppliers identified as at risk', '', ''],
                ['At-risk suppliers with CAPs agreed', '', ''],
                ['At-risk suppliers with CAPs closed', '', ''],
                ['Suppliers terminated over FOA/CB concerns', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-407-1-q5',
            question: 'List suppliers identified as at risk, the nature of risk, and actions taken.',
            type: 'table',
            tableHeaders: ['Supplier (Anonymized/ID)', 'Tier (1/2/3)', 'Country/Category', 'Risk Drivers', 'Workers Affected (Est.)', 'Key Findings', 'Corrective Actions/Deadlines', 'Current Status', 'Responsible Exit? (Y/N)'],
            tableRows: [['', '', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-407-1-q6',
            question: 'Provide quantitative indicators for 407-1.',
            type: 'table',
            tableHeaders: ['Metric', 'Formula', 'Result'],
            tableRows: [
                ['% operations assessed for FOA/CB risk', '(Operations assessed ÷ Total operations) × 100', ''],
                ['% operations identified as at risk', '(At-risk operations ÷ Total operations) × 100', ''],
                ['% at-risk operations with mitigation', '(At-risk ops with mitigation ÷ At-risk ops) × 100', ''],
                ['% suppliers assessed for FOA/CB risk', '(Suppliers assessed ÷ Total suppliers) × 100', ''],
                ['% suppliers identified as at risk', '(At-risk suppliers ÷ Total suppliers) × 100', ''],
                ['Supplier CAP closure rate', '(At-risk suppliers with CAPs closed ÷ At-risk suppliers with CAPs due) × 100', '']
            ],
            answer: []
        },
        {
            id: 'gri-407-1-q7',
            question: 'Describe engagement and remedy outcomes (e.g., recognition agreements signed, reinstatements, public corrections, grievance channel access expanded).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-407-1-q8',
            question: 'If applicable, disclose incidents of interference and outcomes (aggregate only; no personal data).',
            type: 'table',
            tableHeaders: ['Allegation Type', 'Reported (No.)', 'Substantiated (No.)', 'Remedy/Outcome', 'Notes'],
            tableRows: [['', '', '', '', '']],
            answer: []
        }
    ],

    'gri-408-1': [
        {
            id: 'gri-408-1-q1',
            question: 'Describe your methodology for identifying "operations and suppliers at significant risk" (criteria, data sources, thresholds, frequency). Provide counts and coverage.',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes / Methodology'],
            tableRows: [
                ['Total operations in reporting boundary', '', ''],
                ['Operations assessed for child-labour risk (this period)', '', ''],
                ['Operations identified as at significant risk', '', ''],
                ['Total active suppliers (in scope)', '', ''],
                ['Suppliers assessed for child-labour risk (this period)', '', ''],
                ['Suppliers identified as at significant risk', '', ''],
                ['At-risk operations with mitigation/remediation plan', '', ''],
                ['At-risk suppliers with agreed CAPs', '', ''],
                ['At-risk suppliers with CAPs closed (this period)', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-408-1-q2',
            question: 'List operations identified as at significant risk (anonymized if required), nature of risk and mitigation actions taken or planned.',
            type: 'table',
            tableHeaders: ['Operation/Site (anonymized)', 'Country', 'Reason/risk drivers', 'Workers/children affected (est.)', 'Mitigation / Remediation actions', 'Status', 'Evidence / Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-408-1-q3',
            question: 'List suppliers identified as at significant risk and actions taken.',
            type: 'table',
            tableHeaders: ['Supplier (anonymized / ID)', 'Tier', 'Country', 'Risk drivers (e.g., recruitment agents, informal child work in region)', 'Findings (summary)', 'Corrective actions / CAP timeline', 'Current status'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-408-1-q4',
            question: 'For substantiated child-labour incidents, provide aggregated remediation outcomes (no PII).',
            type: 'table',
            tableHeaders: ['Outcome type', 'Number of cases', 'Primary interventions provided', '% of cases with multi-stakeholder involvement (govt/NGO)', 'Notes'],
            tableRows: [
                ['Children removed from workplace and returned to family/guardian', '', '', '', ''],
                ['Children placed into education or training', '', '', '', ''],
                ['Families provided with livelihood support', '', '', '', ''],
                ['Supplier relationships terminated (responsible exit)', '', '', '', ''],
                ['Cases referred to national authorities', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-408-1-q5',
            question: 'Provide narrative on lessons learned, systemic root causes identified, and changes implemented in the period (policy, supplier selection, community programs, age verification improvements).',
            type: 'text',
            answer: ''
        }
    ],

    'gri-409-1': [
        {
            id: 'gri-409-1-q1',
            question: 'Describe your methodology for identifying "operations and suppliers at significant risk" (screening criteria, thresholds, data sources, sampling approach, frequency).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-409-1-q2',
            question: 'Provide summary counts and coverage.',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes / Methodology'],
            tableRows: [
                ['Total operations in reporting boundary', '', ''],
                ['Operations assessed for forced-labour risk (period)', '', ''],
                ['Operations identified as at significant risk', '', ''],
                ['Total active suppliers (in scope)', '', ''],
                ['Suppliers assessed for forced-labour risk (period)', '', ''],
                ['Suppliers identified as at significant risk', '', ''],
                ['At-risk operations with remediation/mitigation plan', '', ''],
                ['At-risk suppliers with CAPs agreed', '', ''],
                ['At-risk suppliers with CAPs closed (period)', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-1-q3',
            question: 'List operations identified at significant risk (anonymized if necessary), main risk drivers and actions taken.',
            type: 'table',
            tableHeaders: ['Operation/Site (anonymized)', 'Country', 'Main risk drivers (e.g., migrant labour, recruiter abuse)', 'Workers affected (est.)', 'Actions taken (mitigation/remediation)', 'Status', 'Evidence/Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-409-1-q4',
            question: 'List suppliers identified at significant risk and actions taken.',
            type: 'table',
            tableHeaders: ['Supplier (anon/ID)', 'Tier', 'Country', 'Risk drivers', 'Key findings', 'Corrective actions / CAP timeline', 'Current status', 'Responsible exit? (Y/N)'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-409-1-q5',
            question: 'Provide aggregated statistics on types of forced-labour indicators found in substantiated cases (count each type; a case may have multiple indicators).',
            type: 'table',
            tableHeaders: ['Indicator (examples)', 'Number of substantiated instances', 'Typical context / notes'],
            tableRows: [
                ['Retention/withholding of identity documents', '', ''],
                ['Deceptive recruitment (terms changed)', '', ''],
                ['Recruitment fees/worker debt leading to bondage', '', ''],
                ['Withholding of wages or prolonged non-payment', '', ''],
                ['Threats, intimidation, violence', '', ''],
                ['Restrictions on movement / confinement', '', ''],
                ['Excessive overtime under coercion', '', ''],
                ['Contract substitution (worker forced to accept new terms)', '', ''],
                ['Use of recruitment agents with illegal practices', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-1-q6',
            question: 'Provide anonymized remediation outcomes for substantiated cases.',
            type: 'table',
            tableHeaders: ['Outcome type', 'Number of cases', 'Key interventions provided', '% with multi-stakeholder involvement (Govt/NGO)', 'Notes'],
            tableRows: [
                ['Worker returned to safe employment (same employer, reformed conditions)', '', '', '', ''],
                ['Worker relocated/repatriated with support', '', '', '', ''],
                ['Recruitment fees reimbursed', '', '', '', ''],
                ['Employers/suppliers sanctioned/terminated', '', '', '', ''],
                ['Legal cases/authority referrals', '', '', '', ''],
                ['Other (cash relief, medical, psychosocial)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-1-q7',
            question: 'For suppliers with CAPs, provide closure and compliance metrics.',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes'],
            tableRows: [
                ['Supplier CAPs opened (period)', '', ''],
                ['Supplier CAPs closed (period)', '', ''],
                ['% CAPs closed on time', '', ''],
                ['CAPs escalated to termination', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-409-1-q8',
            question: 'Provide narrative on lessons learned, systemic root causes identified (e.g., recruiter ecosystem, poverty-driven migration, weak enforcement), and any policy or program changes implemented during the period.',
            type: 'text',
            answer: ''
        }
    ],

    'gri-410-1': [
        {
            id: 'gri-410-1-q1',
            question: 'Security personnel headcount & training coverage (primary table for 410-1) - Provide counts for employees and contractors and compute % trained.',
            type: 'table',
            tableHeaders: ['Region / Site', 'Security personnel — Employees (#)', 'Security personnel — Contractors (#)', 'Total security personnel (#)', 'Employees trained in org HR/ROE (#)', 'Contractors trained in org HR/ROE (#)', '% Employees trained', '% Contractors trained', 'Avg training hours — Employees', 'Avg training hours — Contractors', 'Training provider / evidence ID'],
            tableRows: [
                ['Region A', '', '', '', '', '', '', '', '', '', ''],
                ['Region B', '', '', '', '', '', '', '', '', '', ''],
                ['TOTAL', '', '', '', '', '', '', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-410-1-q2',
            question: 'Provide a short summary of the human-rights/ROE training curriculum (topics, scenario drills, assessment).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-1-q3',
            question: 'Are training records auditable (LMS reports, certificates)? Provide evidence IDs.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-1-q4',
            question: 'Incidents of excessive force, use-of-force investigations and outcomes (aggregate, anonymized). Use the table below:',
            type: 'table',
            tableHeaders: ['Incident ID (anon)', 'Date', 'Region/Site', 'Type of incident', 'Persons injured (Y/N)', 'Substantiated (Y/N)', 'Remedy / Disciplinary action', 'Status (closed/ongoing)'],
            tableRows: [['', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-410-1-q5',
            question: 'Number of security personnel vetted out (not hired or removed) due to past human-rights concerns or criminal history (aggregate).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-410-1-q6',
            question: 'Percentage of security contracts that include human-rights & ROE clauses and % of contracts audited for compliance.',
            type: 'text',
            answer: ''
        }
    ],

    'gri-418-1': [
        {
            id: 'gri-418-1-q1',
            question: 'Aggregated reporting (reporting period) - Provide aggregated figures for the reporting period:',
            type: 'table',
            tableHeaders: ['Indicator', 'Value'],
            tableRows: [
                ['# substantiated privacy complaints (GRI 418-1)', ''],
                ['# confirmed data breaches affecting customers', ''],
                ['# customers / data subjects affected (approx.)', ''],
                ['# incidents resulting in regulatory notification', ''],
                ['# incidents resulting in fines / enforcement action', ''],
                ['Total financial impact (fines, remediation costs) (currency)', '']
            ],
            answer: []
        },
        {
            id: 'gri-418-1-q2',
            question: 'Incident register - For each substantiated complaint or confirmed customer data loss/breach provide the table below.',
            type: 'table',
            tableHeaders: ['Incident ID', 'Date detected', 'Detection channel (customer, monitoring, regulator)', 'Systems / Data affected', '# customers affected (est.)', 'Nature of breach (unauthorised access / loss / disclosure / accidental)', 'Root cause (summary)', 'Actions taken (containment / remediation)', 'Notified regulator? (Y/N + date)', 'Customers notified? (Y/N + date)', 'Financial impact', 'Status (Closed / Ongoing)'],
            tableRows: [['', '', '', '', '', '', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-1-q3',
            question: 'For each above, attach a short incident summary (max 300 words) describing: how identified; investigation steps; engagement with affected customers; remediation/compensation provided; verification of remediation; lessons learned.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-418-1-q4',
            question: 'If complaints were investigated and substantiated without a wider data breach, log them here (one row per complaint type):',
            type: 'table',
            tableHeaders: ['Complaint ID', 'Date', 'Channel', 'Type (unauthorised use, data inaccuracy, failure to delete, improper profiling, other)', 'Investigation outcome', 'Remedy / action', 'Time to resolve (days)'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-418-1-q5',
            question: 'Provide the number of DSRs received and processed in the reporting period and whether any escalated to regulator or resulted in complaints.',
            type: 'table',
            tableHeaders: ['Request type', '# received', '# fulfilled within SLA', '# escalated to regulator / complaint', 'Typical SLA (days)'],
            tableRows: [['', '', '', '', '']],
            answer: []
        }
    ],

    'gri-411-1': [
        {
            id: 'gri-411-1-q1',
            question: 'Describe your methodology for identifying operations and suppliers "at risk" (screening criteria, data sources, social baseline, thresholds, frequency, who conducted the assessment).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-1-q2',
            question: 'Provide counts and coverage for operations and suppliers:',
            type: 'table',
            tableHeaders: ['Metric', 'Number', 'Notes / Methodology'],
            tableRows: [
                ['Total operations in reporting boundary', '', ''],
                ['Operations assessed for Indigenous-rights risk (this period)', '', ''],
                ['Operations identified as at significant risk', '', ''],
                ['Total active suppliers (in scope)', '', ''],
                ['Suppliers assessed for Indigenous-rights risk (this period)', '', ''],
                ['Suppliers identified as at significant risk', '', ''],
                ['At-risk operations with mitigation / FPIC / agreements in place', '', ''],
                ['At-risk suppliers with CAPs or agreements', '', ''],
                ['At-risk suppliers with CAPs closed (this period)', '', '']
            ],
            answer: []
        },
        {
            id: 'gri-411-1-q3',
            question: 'List operations identified as at significant risk (anonymize if requested), the nature of risk and actions taken:',
            type: 'table',
            tableHeaders: ['Operation / Site (anonymized)', 'Country / Region', 'Nature of risk (land use, cultural sites, resource access)', 'Indigenous group(s) involved', 'Actions taken (e.g., FPIC, redesign, buffer)', 'Status', 'Evidence / Doc ID'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-1-q4',
            question: 'List suppliers identified as at significant risk and actions taken:',
            type: 'table',
            tableHeaders: ['Supplier (anonymized / ID)', 'Tier', 'Country / Category', 'Risk drivers (e.g., sourcing from contested lands)', 'Findings summary', 'Corrective actions / timeline', 'Current status'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-1-q5',
            question: 'For operations or suppliers where rights were at risk, describe remediation or outcomes (agreements reached, project redesign, compensation, reinstatement of access, cultural measures). Provide aggregated examples.',
            type: 'table',
            tableHeaders: ['Case ID (anon)', 'Affected group', 'Impact type', 'Remediation / Outcome', 'Multi-stakeholder involvement (Y/N)', 'Status'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-411-1-q6',
            question: 'Provide narrative on FPIC processes applied this period (projects where FPIC was sought, whether consent/agreement was achieved, documentation and community sign-off, any disputes).',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-411-1-q7',
            question: 'Report any incidents of rights violations affecting Indigenous peoples (aggregate; no PII): nature, number, remedial action, and status.',
            type: 'table',
            tableHeaders: ['Incident type', 'Reported (No.)', 'Substantiated (No.)', 'Remedial action', 'Status'],
            tableRows: [
                ['Access restriction / displacement', '', '', '', ''],
                ['Damage to cultural heritage', '', '', '', ''],
                ['Resource access loss (fishing, grazing)', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        }
    ],

    'gri-413-1': [
        {
            id: 'gri-413-1-q1',
            question: 'Which stakeholder groups were involved? Provide numbers if possible.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-1-q2',
            question: 'For each impact assessment: describe methodology, scope, key findings, and actions implemented.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-1-q3',
            question: 'For each development program: list objectives, beneficiaries (disaggregated by sex, age, Indigenous status), total spend, and outcomes.',
            type: 'table',
            tableHeaders: ['Operation / Project', 'Location', 'Engagement Conducted? (Y/N)', 'Date(s)', 'Impact Assessment Completed? (Y/N + Date)', 'Development Program Implemented? (Y/N)', 'Short Description'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-413-1-q4',
            question: 'Programme beneficiaries breakdown:',
            type: 'table',
            tableHeaders: ['Programme', 'Beneficiaries Male', 'Beneficiaries Female', 'Beneficiaries Indigenous / Vulnerable', '# Households Reached', 'Total Spend'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        }
    ],

    'gri-413-2': [
        {
            id: 'gri-413-2-q1',
            question: 'Describe context, significance, and community engagement.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-2-q2',
            question: 'If displacement or loss of access occurred, provide Resettlement Action Plan (RAP) or equivalent.',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-413-2-q3',
            question: 'Number of grievances, timelines, resolution status, and monitoring.',
            type: 'table',
            tableHeaders: ['Operation / Project', 'Location', 'Actual / Potential', 'Nature of Impact', 'Stakeholder Groups Affected', 'Date Identified', 'Actions Taken', 'Status', 'Evidence'],
            tableRows: [['', '', '', '', '', '', '', '', '']],
            answer: []
        }
    ],

    'gri-414-1': [
        {
            id: 'gri-414-1-q1',
            question: 'In the reporting period, how many new suppliers were engaged?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-1-q2',
            question: 'How many of these were screened for social criteria?',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-1-q3',
            question: 'Please complete the following table:',
            type: 'table',
            tableHeaders: ['Total New Suppliers', '# Screened on Social Criteria', '% Screened', 'Key Criteria Used (list)'],
            tableRows: [['', '', '', '']],
            answer: []
        }
    ],

    'gri-414-2': [
        {
            id: 'gri-414-2-q1',
            question: 'Were any actual or potential negative social impacts identified in your supply chain during the reporting period? Please provide details in the table below:',
            type: 'table',
            tableHeaders: ['Supplier Name / ID', 'Country / Region', 'Type of Impact (Child labor, H&S, etc.)', 'Actual / Potential', 'Severity', 'Action Taken (Audit, Corrective Plan, Termination)', 'Status (Resolved / Ongoing)'],
            tableRows: [['', '', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-414-2-q2',
            question: 'How many suppliers were: • Subject to impact assessments: ______ • Identified with negative impacts: ______ • With which business relationships were terminated due to negative impacts: ______ • Where corrective action was taken and relationship continued: ______',
            type: 'text',
            answer: ''
        },
        {
            id: 'gri-414-2-q3',
            question: 'Supplier Engagement & Development Programs (Optional Disclosure)',
            type: 'table',
            tableHeaders: ['Program / Initiative', 'Objective', 'Supplier Group', 'Geographic Scope', 'Outcomes / Improvements'],
            tableRows: [['', '', '', '', '']],
            answer: []
        }
    ],

    'gri-415-1': [
        {
            id: 'gri-415-1-q1',
            question: 'Did your organization make monetary or in-kind political contributions during the reporting period? If yes, please provide details in the table below:',
            type: 'table',
            tableHeaders: ['Recipient / Beneficiary', 'Type (Monetary / In-kind)', 'Amount Contributed (Specify Currency)', 'Country / Region', 'Purpose / Description', 'Approval Authority'],
            tableRows: [['', '', '', '', '', '']],
            answer: []
        },
        {
            id: 'gri-415-1-q2',
            question: 'Please summarize political contributions by geographic region:',
            type: 'table',
            tableHeaders: ['Region', 'Total Monetary Contributions', 'Total In-kind Contributions', '% of Total Contributions'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-415-1-q3',
            question: 'Please summarize contributions by political party or group:',
            type: 'table',
            tableHeaders: ['Political Party / Group', 'Amount Contributed', 'Country / Region', 'In-kind Support (if any)'],
            tableRows: [['', '', '', '']],
            answer: []
        },
        {
            id: 'gri-415-1-q4',
            question: 'Are there any restrictions or prohibitions on political contributions (e.g., ban on foreign contributions, prohibition on corporate donations)? Please specify details in the table below:',
            type: 'table',
            tableHeaders: ['Restriction / Prohibition', 'Applicable Region(s)', 'Legal / Internal Policy Basis'],
            tableRows: [['', '', '']],
            answer: []
        }
    ],

    // Oil and Gas Sector Disclosures
    'ghg-emissions': [
        {
            id: 'sector-ghg-1',
            question: 'Describe actions taken to manage flaring and venting and the effectiveness of actions taken',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-ghg-2',
            question: 'Report the percentage of gross direct (Scope 1) GHG emissions from CH4',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-ghg-3',
            question: 'Report the breakdown of gross direct (Scope 1) GHG emissions by type of source (stationary combustion, process, fugitive)',
            type: 'text',
            answer: ''
        }
    ],

    'climate-adaptation': [
        {
            id: 'sector-climate-1',
            question: 'Describe policies, commitments, and actions of the organization to prevent or mitigate the impacts of the transition to a low-carbon economy on workers and local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-2',
            question: 'Report the level and function within the organization that has been assigned responsibility for managing risks and opportunities due to climate change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-3',
            question: 'Describe the board\'s oversight in managing risks and opportunities due to climate change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-4',
            question: 'Report whether responsibility to manage climate change-related impacts is linked to performance assessments or incentive mechanisms, including in the remuneration policies for highest governance body members and senior executives.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-5',
            question: 'Describe the climate change-related scenarios used to assess the resilience of the organization\'s strategy, including a 2°C or lower scenario.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-6',
            question: 'Report the emissions potential for proven and probable reserves.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-7',
            question: 'Report the internal carbon-pricing and oil and gas pricing assumptions that have informed the identification of risks and opportunities due to climate change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-8',
            question: 'Describe how climate change-related risks and opportunities affect or could affect the organization\'s operations or revenue, including: development of currently proven and probable reserves; potential write-offs and early closure of existing assets; oil and gas production volumes for the current reporting period and projected volumes for the next five years.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-9',
            question: 'Report the percentage of capital expenditure (CapEx) that is allocated to investments in: prospection, exploration, and development of new reserves; energy from renewable sources (by type of source); technologies to remove CO2 from the atmosphere and nature-based solutions to mitigate climate change; other research and development initiatives that can address the organization\'s risks related to climate change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-10',
            question: 'Report net mass of CO in metric tons captured and removed from the atmosphere (CO stored less the GHG emitted in the process).',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-11',
            question: 'Report how the goals and targets for GHG emissions are set, specify whether they are informed by scientific consensus, and list any authoritative intergovernmental instruments or mandatory legislation the goals and targets are aligned with.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-12',
            question: 'Report the Scopes (1, 2, 3) of GHG emissions, activities, and business relationships to which the goals and targets apply.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-13',
            question: 'Report the baseline for the goals and targets and the timeline for achieving them.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-climate-14',
            question: 'Describe the organization\'s approach to public policy development and lobbying on climate change, including: the organization\'s stance on significant issues related to climate change that are the focus of its participation in public policy development and lobbying, and any differences between these positions and its stated policies, goals, or other public positions; whether it is a member of, or contributes to, any representative associations or committees that participate in public policy development and lobbying on climate change.',
            type: 'text',
            answer: ''
        }
    ],

    'air-emissions': [
        {
            id: 'sector-air-1',
            question: 'Describe actions taken to improve product quality to reduce air emissions',
            type: 'text',
            answer: ''
        }
    ],

    'biodiversity': [
        {
            id: 'sector-bio-1',
            question: 'Describe policies and commitments to achieving no net loss or a net gain to biodiversity on operational sites; and whether these commitments apply to existing and future operations and to operations beyond areas of high biodiversity value.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-bio-2',
            question: 'Report whether application of the mitigation hierarchy has informed actions to manage biodiversity-related impacts.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-bio-3',
            question: 'Report significant impacts on biodiversity with reference to affected habitats and ecosystems.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-bio-4',
            question: 'Describe how the application of the mitigation hierarchy, if applicable, has resulted in: areas protected through avoidance measures or offset measures; areas restored through on-site restoration measures or offset measures.',
            type: 'text',
            answer: ''
        }
    ],

    'waste': [
        {
            id: 'sector-waste-1',
            question: 'When reporting the composition of the waste generated, include a breakdown of the following waste streams, if applicable: Drilling waste (muds and cuttings), Scale and sludges, Tailings',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-waste-2',
            question: 'When reporting the composition of the waste diverted from disposal, include a breakdown of the following waste streams, if applicable: Drilling waste (muds and cuttings), Scale and sludges, Tailings',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-waste-3',
            question: 'When reporting the composition of the waste directed to disposal, include a breakdown of the following waste streams, if applicable: Drilling waste (muds and cuttings), Scale and sludges, Tailings',
            type: 'text',
            answer: ''
        }
    ],

    'water-effluents': [
        {
            id: 'sector-water-1',
            question: 'Report volume in megaliters of produced water and process wastewater discharged.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-water-2',
            question: 'Report the concentration (mg/L) of hydrocarbons discharged in produced water and process wastewater.',
            type: 'text',
            answer: ''
        }
    ],

    'closure-rehabilitation': [
        {
            id: 'sector-closure-1',
            question: 'Describe the approach to engaging workers in advance of significant operational changes.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-closure-2',
            question: 'List the operational sites that: have closure and rehabilitation plans in place; have been closed; are in the process of being closed.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-closure-3',
            question: 'List the decommissioned structures left in place and describe the rationale for leaving them in place.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-closure-4',
            question: 'Report the total monetary value of financial provisions for closure and rehabilitation made by the organization, including post-closure monitoring and aftercare for operational sites.',
            type: 'text',
            answer: ''
        }
    ],

    'asset-integrity': [
        {
            id: 'sector-asset-1',
            question: 'For each significant spill, report the cause of the spill and the volume of spill recovered.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-asset-2',
            question: 'Report the total number of Tier 1 and Tier 2 process safety events, and a breakdown of this total by business activity (e.g., exploration, development, production, closure and rehabilitation, refining, processing, transportation, storage).',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-asset-3',
            question: 'List the organization\'s tailings facilities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-asset-4',
            question: 'For each tailings facility: describe the tailings facility; report whether the facility is active, inactive, or closed; report the date and main findings of the most recent risk assessment.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-asset-5',
            question: 'Describe actions taken to: manage impacts from tailings facilities, including during closure and post-closure; prevent catastrophic failures of tailings facilities.',
            type: 'text',
            answer: ''
        }
    ],

    'economic-impacts': [
        {
            id: 'sector-economic-1',
            question: 'Describe the community development programs in place that are intended to enhance positive impacts for local communities, including the approach to providing employment, procurement, and training opportunities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-economic-2',
            question: 'Report direct economic value generated and distributed (EVG&D) by project.',
            type: 'text',
            answer: ''
        }
    ],

    'local-communities': [
        {
            id: 'sector-local-1',
            question: 'Describe the approach to identifying stakeholders within local communities and to engaging with them.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-local-2',
            question: 'List the vulnerable groups that the organization has identified within local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-local-3',
            question: 'List any collective or individual rights that the organization has identified that are of particular concern for local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-local-4',
            question: 'Describe the approach to engaging with vulnerable groups, including: how it seeks to ensure meaningful engagement; and how it seeks to ensure safe and equitable gender participation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-local-5',
            question: 'Describe impacts on the health of local communities as a result of exposure to pollution caused by operations or use of hazardous substances.',
            type: 'text',
            answer: ''
        }
    ],

    'land-resource-rights': [
        {
            id: 'sector-land-1',
            question: 'Describe the approach to engaging with affected vulnerable groups, including: how the organization seeks to ensure engagement is meaningful; how the organization seeks to ensure safe and equitable gender participation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-land-2',
            question: 'Describe the approach to providing remediation to local communities or individuals subject to involuntary resettlement, such as the process for establishing compensation for loss of assets or other assistance to improve or restore standards of living or livelihoods.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-land-3',
            question: 'List the locations of operations that caused or contributed to involuntary resettlement or where such resettlement is ongoing. For each location, describe how peoples\' livelihoods and human rights were affected and restored.',
            type: 'text',
            answer: ''
        }
    ],

    'indigenous-rights': [
        {
            id: 'sector-indigenous-1',
            question: 'Describe the community development programs that are intended to enhance positive impacts for indigenous peoples, including the approach to providing employment, procurement, and training opportunities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-indigenous-2',
            question: 'Describe the approach of engaging with indigenous peoples, including: how the organization seeks to ensure engagement is meaningful; how the organization seeks to ensure indigenous women can participate safely and equitably.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-indigenous-3',
            question: 'Describe the identified incidents of violations involving the rights of indigenous peoples.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-indigenous-4',
            question: 'List the locations of operations where indigenous peoples are present or affected by activities of the organization.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-indigenous-5',
            question: 'Report if the organization has been involved in a process of seeking free, prior and informed consent (FPIC) from indigenous peoples for any of the organization\'s activities, including, in each case: whether the process has been mutually accepted by the organization and the affected indigenous peoples; whether an agreement has been reached, and if so, if the agreement is publicly available.',
            type: 'text',
            answer: ''
        }
    ],

    'conflict-security': [
        {
            id: 'sector-conflict-1',
            question: 'List the locations of operations in areas of conflict',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-conflict-2',
            question: 'Describe the approach to ensuring respect for human rights by public and private security providers.',
            type: 'text',
            answer: ''
        }
    ],

    'anti-corruption': [
        {
            id: 'sector-anticorruption-1',
            question: 'Describe how potential impacts of corruption or risks of corruption are managed in the organization\'s supply chain.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-anticorruption-2',
            question: 'Describe the whistleblowing and other mechanisms in place for individuals to raise concerns about corruption.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-anticorruption-3',
            question: 'Describe the approach to contract transparency, including: whether contracts and licenses are made publicly and, if so, where they are published; if contracts or licenses are not publicly available, the reason for this and actions taken to make them public in the future.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-anticorruption-4',
            question: 'List the organization\'s beneficial owners and explain how the organization identifies the beneficial owners of business partners, including joint ventures and suppliers.',
            type: 'text',
            answer: ''
        }
    ],

    'payments-governments': [
        {
            id: 'sector-payments-1',
            question: 'Report the financial relationship between the government and the SOE.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-payments-2',
            question: 'Report a breakdown of the payments to governments levied at the project-level, by project and the following revenue streams, if applicable: The host government\'s production entitlement; National state-owned company production; Royalties; Dividends; Bonuses (e.g., signature, discovery, and production bonuses); License fees, rental fees, entry fees; and other considerations for licenses or concessions; Any other significant payments and material benefits to government.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-payments-3',
            question: 'Report the value of any thresholds that have been applied and any other contextual information necessary to understand how the project-level payments to governments reported have been compiled.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-payments-4',
            question: 'For oil and gas purchased from the state, or from third parties appointed by the state to sell on their behalf, report: volumes and types of oil and gas purchased; full names of the buying entity and the recipient of the payment; payments made for the purchase.',
            type: 'text',
            answer: ''
        }
    ],

    'public-policy': [
        {
            id: 'sector-policy-1',
            question: 'Describe the organization\'s stance on significant issues that are the focus of its participation in public policy development and lobbying; and any differences between these positions and its stated policies, goals, or other public positions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'sector-policy-2',
            question: 'Report whether the organization is a member of, or contributes to, any representative associations or committees that participate in public policy development and lobbying, including: the nature of this contribution; any differences between the organization\'s stated policies, goals, or other public positions on significant issues related to climate change, and the positions of the representative associations or committees.',
            type: 'text',
            answer: ''
        }
    ],

    // Mining Sector Disclosures
    'mining-ghg-emissions': [
        {
            id: 'mining-ghg-1',
            question: 'When reporting on gross direct (Scope 1) GHG emissions, include land use change emissions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-ghg-2',
            question: 'Report a breakdown of the gross direct (Scope 1) GHG emissions by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-ghg-3',
            question: 'Report a breakdown of the gross location-based energy indirect (Scope 2) GHG emissions by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-ghg-4',
            question: 'Report a breakdown of the gross market-based energy indirect (Scope 2) GHG emissions by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-ghg-5',
            question: 'Report a breakdown of the GHG emissions intensity ratio by mine site.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-climate-adaptation': [
        {
            id: 'mining-climate-1',
            question: 'Describe the climate change-related scenarios used to assess the resilience of the organization\'s strategy, including a well-below 2°C, preferably 1.5°C, scenario.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-climate-2',
            question: 'Report whether the organization has a climate change adaptation plan in place, and if so, provide a summary of the plan and the progress made in implementing the plan, and describe how engagement with stakeholders has informed the plan.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-climate-3',
            question: 'Describe how the substantive changes in operations, revenue, or expenditure due to climate change affect or could affect the organization\'s workers and suppliers, its contributions to economic development, and its payments to governments.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-air-emissions': [
        {
            id: 'mining-air-1',
            question: 'For each mine site, report significant air emissions relevant for the site, in kilograms or multiples.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-biodiversity': [
        {
            id: 'mining-bio-1',
            question: 'Report information on the ecologically sensitive areas for all mine sites.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-bio-2',
            question: 'Report direct drivers of biodiversity loss for all mine sites.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-bio-3',
            question: 'Report changes in the state of biodiversity for all mine sites.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-bio-4',
            question: 'Report information on ecosystem services for all mine sites.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-waste': [
        {
            id: 'mining-waste-1',
            question: 'When reporting the composition of the waste generated, include a breakdown of the following waste streams: rock waste; Tailings',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-waste-2',
            question: 'Report a breakdown of the total waste generated and the composition of the waste by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-waste-3',
            question: 'When reporting the composition of the waste diverted from disposal, include a breakdown of the following waste streams, if applicable: rock waste; Tailings',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-waste-4',
            question: 'Report a breakdown of the total waste diverted from disposal and the composition of the waste by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-waste-5',
            question: 'When reporting the composition of the waste directed to disposal, include a breakdown of the following waste streams, if applicable: rock waste; Tailings',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-waste-6',
            question: 'Report a breakdown of the total waste directed to disposal and the composition of the waste by mine site.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-tailings': [
        {
            id: 'mining-tailings-1',
            question: 'Report whether the organization complies with or has committed to comply with a recognized international standard on tailings management, and, if available, provide a link to the most recent publicly disclosed information.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-tailings-2',
            question: 'Report the tailings disposal methods used by the organization.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-tailings-3',
            question: 'List the organization\'s tailings facilities, and report the name, location, and ownership status, including whether the organization is the operator.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-tailings-4',
            question: 'For each tailings facility not confirmed to be in a state of safe closure: describe the tailings facility, including its construction method; report whether the facility is active, inactive, or closed; report the maximum permitted storage capacity and the total weight of tailings stored in metric tons; report the Consequence Classification in line with Requirement 4.1 of the GISTM; report the frequency of risk assessments and a summary of the most recent risk assessment findings; report the date and material findings of the most recent independent technical review, including the implementation of mitigation measures and the date of the next review.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-water-effluents': [
        {
            id: 'mining-water-1',
            question: 'Describe actions taken to prevent or mitigate negative impacts from acid mine drainage.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-water-2',
            question: 'Report water withdrawal by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-water-3',
            question: 'Report water discharge by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-water-4',
            question: 'Report water consumption by mine site.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-closure-rehabilitation': [
        {
            id: 'mining-closure-1',
            question: 'Describe how engagement with workers, suppliers, local communities, and other relevant stakeholders has informed closure planning and implementation, including post-mining land use.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-closure-2',
            question: 'For each mine site, report whether it: has a closure and rehabilitation plan in place; is undergoing closure and rehabilitation activities; has been closed and rehabilitated.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-closure-3',
            question: 'For each closure and rehabilitation plan: report whether the plan has been approved by relevant authorities; report the dates of the most recent and next reviews of the plan.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-closure-4',
            question: 'For each mine site, report in hectares: total land disturbed and not yet rehabilitated; total land disturbed and rehabilitated (including progressively rehabilitated, if applicable).',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-closure-5',
            question: 'For each mine site, report the estimated life of the mine (LOM).',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-closure-6',
            question: 'For financial provisions made by the organization for closure and rehabilitation, including environmental and socioeconomic post-closure monitoring and aftercare for mine sites, report: the total estimated closure cost (not discounted), whether the financial provision covers the full amount of the current estimated closure cost, and whether the financial provision made is in line with the applicable regulatory requirements, by mine site; the methodology used to calculate the estimated closure cost; financial instruments used or developed to guarantee adequate financial provisions for closure and rehabilitation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-closure-7',
            question: 'Describe non-financial provisions made by the organization to manage the local community\'s socioeconomic transition to a sustainable post-mining economy, including collaborative efforts, projects, and programs.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-critical-incident': [
        {
            id: 'mining-incident-1',
            question: 'Describe the organization\'s approach to emergency preparedness and response plans, including frequency of testing the plans, and how engagement with local communities, workers, public sector agencies, first responders, and local authorities and institutions has informed the plans.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-incident-2',
            question: 'Report the number of critical incidents in the reporting period, describe their impacts, and actions taken to remediate them.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-incident-3',
            question: 'Report the percentage of mine sites that have emergency preparedness and response plans in place, and list the sites that do not.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-economic-impacts': [
        {
            id: 'mining-economic-1',
            question: 'Describe the approach to providing employment, procurement, and training opportunities to local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-economic-2',
            question: 'Report community investments by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-economic-3',
            question: 'Report whether a community needs assessment was conducted to determine the need for infrastructure and services, and how the assessment informed the infrastructure investments and services supported.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-economic-4',
            question: 'Report the number, total spend, and description of education and skills programs deployed for workers who are not employees.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-economic-5',
            question: 'Report the percentage of the organization\'s procurement budget spent on local suppliers by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-economic-6',
            question: 'Report the percentage of workers hired from the local community at the mine-site level, broken down by gender, and the organization\'s definition used for \'local community\'.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-local-communities': [
        {
            id: 'mining-community-1',
            question: 'Describe the approach to identifying stakeholders, including vulnerable groups, within local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-community-2',
            question: 'Describe the approach to engaging with local communities at each phase of the life of the mine, including: how the organization seeks to ensure meaningful engagement; how the organization supports safe and equitable gender participation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-community-3',
            question: 'Describe the approach to developing and implementing community development programs, including how engagement with local stakeholders, impact assessments, and community needs assessments have informed the programs.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-community-4',
            question: 'Report any formal community development agreements made by the organization by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-community-5',
            question: 'For each mine site, describe impacts on the health and safety of local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-community-6',
            question: 'For each mine site, report: the number and types of grievances from local communities during the reporting period; the percentage of grievances that were addressed and resolved during the reporting period; the percentage of grievances resolved through remediation during the reporting period.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-land-resource-rights': [
        {
            id: 'mining-land-1',
            question: 'Describe the approach to engaging with stakeholders whose rights to land and resources are or could be affected by the organization\'s activities, including: how the organization seeks to ensure engagement is meaningful; how the organization seeks to ensure safe and equitable gender participation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-land-2',
            question: 'Describe the policies, commitments, and plans providing remediation to local communities or individuals subject to involuntary resettlement, and the process for establishing compensation for loss of assets, or other assistance to improve or restore standards of living or livelihoods.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-land-3',
            question: 'Describe the procedures in place to monitor and evaluate the effectiveness of the actions taken to remediate negative impacts from involuntary resettlement and the corrective actions taken where necessary.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-land-4',
            question: 'List the mine sites where involuntary resettlement is planned, ongoing, or has taken place. For each mine site listed: report the number of persons who have been or will be displaced, and a breakdown by gender; describe how peoples\' livelihoods and human rights are or could be affected and restored.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-land-5',
            question: 'List the locations of operations where conflicts or violations of land and resource rights (including customary, collective, and informal tenure rights) occurred, and describe the incidents and the stakeholders whose rights are or could be affected.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-indigenous-rights': [
        {
            id: 'mining-indigenous-1',
            question: 'Describe the community development programs that are intended to enhance positive impacts for indigenous peoples, including the approach to providing employment, procurement, and training opportunities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-indigenous-2',
            question: 'Describe the approach of engaging with indigenous peoples, including: how the organization seeks to ensure engagement is meaningful; how the organization seeks to ensure indigenous women can participate safely and equitably.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-indigenous-3',
            question: 'Describe the identified incidents of violations involving the rights of indigenous peoples.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-indigenous-4',
            question: 'List the locations of operations where indigenous peoples are present or affected by activities of the organization.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-indigenous-5',
            question: 'Report if the organization has been involved in a process of seeking free, prior and informed consent (FPIC) from indigenous peoples for any of the organization\'s activities, including, in each case: whether the process has been mutually accepted by the organization and the affected indigenous peoples; whether an agreement has been reached, and if so, if the agreement is publicly available.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-artisanal-mining': [
        {
            id: 'mining-asm-1',
            question: 'Describe the approach to engaging with ASM operators, and the actions taken by the organization to support ASM formalization and professionalization efforts.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-asm-2',
            question: 'Describe the programs in place to enhance positive impacts or mitigate negative impacts involving ASM, including: whether and how the programs incorporate gender considerations, how engagement with local authorities and communities has informed the programs.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-asm-3',
            question: 'If sourcing from artisanal and small-scale mining, describe the policies in place and the process used to identify and assess actual and potential negative impacts.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-asm-4',
            question: 'List the mine sites where ASM occurs on or in close proximity to the site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-asm-5',
            question: 'Report the total number and nature of incidents involving ASM and actions taken to address them.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-security-practices': [
        {
            id: 'mining-security-1',
            question: 'Describe how the organization seeks to prevent or mitigate potential negative impacts from the use of public and private security providers.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-security-2',
            question: 'Report whether the organization is implementing the Voluntary Principles on Security and Human Rights.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-ohs': [
        {
            id: 'mining-ohs-1',
            question: 'Report how the organization ensures the provision of gender-appropriate personal protective equipment for workers.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-ohs-2',
            question: 'Describe the processes used to identify work-related incidents due to sexual and gender-based violence, and to determine corrective actions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-ohs-3',
            question: 'Report how the organization seeks to ensure women\'s participation in formal joint management-worker health and safety committees, and the percentage of women represented in these committees.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-freedom-association': [
        {
            id: 'mining-foa-1',
            question: 'Report the number of strikes and lockouts involving 1,000 or more workers lasting one full shift or longer, and their total duration in worker days idle.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-non-discrimination': [
        {
            id: 'mining-disc-1',
            question: 'Report a breakdown of the percentage of senior management hired from the local community by gender.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-disc-2',
            question: 'Report whether the organization has a gender equality or gender equity plan or policy in place and, if so, provide a summary of the plan, and progress made in implementing the plan.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-disc-3',
            question: 'Report the ratio of basic salary and remuneration of women to men by mine site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-disc-4',
            question: 'Report the ratio of basic salary and remuneration by other relevant indicators of diversity by mine site.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-anti-corruption': [
        {
            id: 'mining-corruption-1',
            question: 'Describe how potential impacts of corruption or risks of corruption are managed in the organization\'s procurement practices and throughout the supply chain.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-corruption-2',
            question: 'Describe the approach to contract transparency, including: whether contracts and licenses are made publicly and, if so, where they are published; if contracts or licenses are not publicly available, the reason for this and actions taken to make them public in the future.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-corruption-3',
            question: 'Report the following information about the organization\'s beneficial owners, including joint ventures: name, nationality, and country of residence; whether they are politically exposed persons; level of ownership; how ownership or control is exerted.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-payments-governments': [
        {
            id: 'mining-payments-1',
            question: 'Report the financial relationship between the government and the SOE.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-payments-2',
            question: 'Report a breakdown of the organization\'s corporate income tax paid and accrued in profit/loss, and other payments to governments, levied at the project-level, by project, and by material revenue stream.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-payments-3',
            question: 'Report any thresholds that have been applied and any other contextual information necessary to understand how the project-level payments to governments reported have been compiled.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-payments-4',
            question: 'For minerals purchased from the state or from third parties appointed by the state to sell on their behalf, report: volumes and types of minerals purchased; full names of the buying entity and the recipient of the payment; payments made for the purchase.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-public-policy': [
        {
            id: 'mining-policy-1',
            question: 'Report whether the organization is a member of, or contributes to, any representative associations or committees that participate in public policy development and lobbying, including: the nature of this contribution; any differences between the organization\'s stated policies, goals, or other public positions on significant issues related to climate change, and the positions of the representative associations or committees.',
            type: 'text',
            answer: ''
        }
    ],

    'mining-conflict-areas': [
        {
            id: 'mining-conflict-1',
            question: 'Describe the approach to ensuring adherence to international humanitarian law when operating in conflict-affected and high-risk areas.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-conflict-2',
            question: 'List the locations of operations in conflict-affected or high-risk areas and how these were identified.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-conflict-3',
            question: 'Describe the due diligence process applied for operations in, or when sourcing from, conflict-affected and high-risk areas and whether it aligns with the OECD Due Diligence Guidance for Responsible Supply Chains of Minerals from Conflict-Affected and High-Risk Areas.',
            type: 'text',
            answer: ''
        },
        {
            id: 'mining-conflict-4',
            question: 'For operations in conflict-affected or high-risk areas, report the potential negative impacts on workers and local communities, including actions to prevent or mitigate the impacts.',
            type: 'text',
            answer: ''
        }
    ],

    // Coal Sector Disclosures
    'coal-ghg-emissions': [
        {
            id: 'coal-ghg-1',
            question: 'Report the percentage of gross direct (Scope 1) GHG emissions from CH4',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-ghg-2',
            question: 'Report the breakdown of gross direct (Scope 1) GHG emissions by type of source (stationary combustion, process, fugitive)',
            type: 'text',
            answer: ''
        }
    ],

    'coal-climate-adaptation': [
        {
            id: 'coal-climate-1',
            question: 'Report whether the organization has a transition plan in place. If so, report whether it is a scheduled resolution item at annual general meetings of shareholders (AGM), if applicable.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-2',
            question: 'Describe policies, commitments, and actions of the organization to prevent or mitigate the impacts of the transition to a low-carbon economy on workers and local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-3',
            question: 'Report the level and function within the organization that has been assigned responsibility for managing risks and opportunities due to climate change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-4',
            question: 'Describe the highest governance body\'s oversight in managing risks and opportunities due to climate change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-5',
            question: 'Report whether responsibility to manage climate change-related impacts is linked to performance assessments or incentive mechanisms, including in the remuneration policies for highest governance body members and senior executives.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-6',
            question: 'Describe the climate change-related scenarios used to assess the resilience of the organization\'s strategy, including a 2°C or lower scenario.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-7',
            question: 'Report the emissions potential for proven and probable reserves.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-8',
            question: 'Report the internal carbon-pricing and oil and gas pricing assumptions that have informed the identification of risks and opportunities due to climate change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-9',
            question: 'Describe how climate change-related risks and opportunities affect or could affect the organization\'s operations or revenue, including: development of currently proven and probable reserves; potential write-offs and early closure of existing assets; oil and gas production volumes for the current reporting period and projected volumes for the next five years.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-10',
            question: 'Report the percentage of capital expenditure (CapEx) that is allocated to investments in: prospection, exploration, and development of new reserves; energy from renewable sources (by type of source); technologies to remove CO2 from the atmosphere and nature-based solutions to mitigate climate change; other research and development initiatives that can address the organization\'s risks related to climate change.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-11',
            question: 'Report net mass of CO2 in metric tons captured and stored, broken down by: Carbon captured at the point source; Carbon captured directly from the atmosphere.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-12',
            question: 'Report planned, ongoing, or completed divestments of coal assets. For each divestment: describe how the organization considered its policy commitments for responsible business conduct; report whether there are provisions in place to ensure that negative impacts from closure are addressed, and that existing closure and rehabilitation plans are followed by the entity acquiring the asset(s).',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-13',
            question: 'Report how the goals and targets for GHG emissions are set, specify whether they are informed by scientific consensus, and list any authoritative intergovernmental instruments or mandatory legislation the goals and targets are aligned with.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-14',
            question: 'Report the Scopes (1, 2, 3) of GHG emissions, activities, and business relationships to which the goals and targets apply.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-15',
            question: 'Report the baseline for the goals and targets and the timeline for achieving them.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-climate-16',
            question: 'Describe the organization\'s approach to public policy development and lobbying on climate change, including: the organization\'s stance on significant issues related to climate change that are the focus of its participation in public policy development and lobbying, and any differences between these positions and its stated policies, goals, or other public positions; whether it is a member of, or contributes to, any representative associations or committees that participate in public policy development and lobbying on climate change.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-air-emissions': [
        {
            id: 'coal-air-1',
            question: 'Describe actions taken by the organization to prevent or mitigate potential negative impacts on local communities and workers from particulate matter (PM) emissions from coal dust.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-air-2',
            question: 'Describe actions taken to improve coal quality to reduce harmful air emissions in the use phase.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-biodiversity': [
        {
            id: 'coal-bio-1',
            question: 'Describe policies and commitments to achieving no net loss or a net gain to biodiversity on operational sites; and whether these commitments apply to existing and future operations and to operations beyond areas of high biodiversity value.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-bio-2',
            question: 'Report whether application of the mitigation hierarchy has informed actions to manage biodiversity-related impacts.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-bio-3',
            question: 'Report significant impacts on biodiversity with reference to affected habitats and ecosystems.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-waste': [
        {
            id: 'coal-waste-1',
            question: 'When reporting the composition of the waste generated, include a breakdown of the following waste streams, if applicable: Drilling waste (muds and cuttings), Scale and sludges, Tailings',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-waste-2',
            question: 'When reporting the composition of the waste diverted from disposal, include a breakdown of the following waste streams, if applicable: Drilling waste (muds and cuttings), Scale and sludges, Tailings',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-waste-3',
            question: 'When reporting the composition of the waste directed to disposal, include a breakdown of the following waste streams, if applicable: Drilling waste (muds and cuttings), Scale and sludges, Tailings',
            type: 'text',
            answer: ''
        }
    ],

    'coal-water-effluents': [
        {
            id: 'coal-water-1',
            question: 'Describe actions taken to prevent or mitigate negative impacts from acid mine drainage.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-closure-rehabilitation': [
        {
            id: 'coal-closure-1',
            question: 'Describe the approach to engaging with local communities and other relevant stakeholders on closure and post-closure planning and implementation, including post-mining land use.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-closure-2',
            question: 'Describe the approach to engaging workers in advance of significant operational changes.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-closure-3',
            question: 'Describe the labor transition plans in place to help workers manage the transition to a post-closure phase of operations (e.g., redeployment, assistance with re-employment, resettlement, and redundancy payments).',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-closure-4',
            question: 'List the operational sites that: have closure and rehabilitation plans in place; have been closed; are in the process of being closed.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-closure-5',
            question: 'List the decommissioned structures left in place and describe the rationale for leaving them in place.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-closure-6',
            question: 'Report the total monetary value of financial provisions for closure and rehabilitation made by the organization, including post-closure monitoring and aftercare for operational sites.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-closure-7',
            question: 'Describe non-financial provisions made by the organization to manage the local community\'s socioeconomic transition to a sustainable post-mining economy, including collaborative efforts, projects, and programs.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-asset-integrity': [
        {
            id: 'coal-asset-1',
            question: 'Report whether the organization complies with the Global Industry Standard on Tailings Management (GISTM) and, if so, provide a link to the most recent information disclosed in line with GISTM Principle 15.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-asset-2',
            question: 'Report the number of critical incidents in the reporting period and describe their impacts.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-asset-3',
            question: 'List the organization\'s tailings facilities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-asset-4',
            question: 'For each tailings facility: describe the tailings facility; report whether the facility is active, inactive, or closed; report the date and main findings of the most recent risk assessment; report the dates of the most recent and next independent technical reviews.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-asset-5',
            question: 'Describe actions taken to: manage impacts from tailings facilities, including during closure and post-closure; prevent catastrophic failures of tailings facilities.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-economic-impacts': [
        {
            id: 'coal-economic-1',
            question: 'Describe the community development programs in place that are intended to enhance positive impacts for local communities, including the approach to providing employment, procurement, and training opportunities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-economic-2',
            question: 'Report direct economic value generated and distributed (EVG&D) by project.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-local-communities': [
        {
            id: 'coal-community-1',
            question: 'Describe the approach to identifying stakeholders within local communities and to engaging with them.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-community-2',
            question: 'List the vulnerable groups that the organization has identified within local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-community-3',
            question: 'List any collective or individual rights that the organization has identified that are of particular concern for local communities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-community-4',
            question: 'Describe the approach to engaging with vulnerable groups, including: how the organization seeks to ensure meaningful engagement; how the organization seeks to ensure safe and equitable gender participation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-community-5',
            question: 'Report the number and type of grievances from local communities identified, including: percentage of the grievances that were addressed and resolved; percentage of the grievances that were resolved through remediation.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-land-resource-rights': [
        {
            id: 'coal-land-1',
            question: 'Describe the approach to engaging with affected vulnerable groups, including: how the organization seeks to ensure engagement is meaningful; how the organization seeks to ensure safe and equitable gender participation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-land-2',
            question: 'Describe the policies or commitments to providing remediation to local communities or individuals subject to involuntary resettlement, such as the process for establishing compensation for loss of assets or other assistance to improve or restore standards of living or livelihoods.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-land-3',
            question: 'List the locations of operations that caused or contributed to involuntary resettlement or where such resettlement is ongoing. For each location, describe how peoples\' livelihoods and human rights were affected and restored.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-indigenous-rights': [
        {
            id: 'coal-indigenous-1',
            question: 'Describe the community development programs that are intended to enhance positive impacts for indigenous peoples, including the approach to providing employment, procurement, and training opportunities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-indigenous-2',
            question: 'Describe the approach of engaging with indigenous peoples, including: how the organization seeks to ensure engagement is meaningful; how the organization seeks to ensure safe and equitable gender participation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-indigenous-3',
            question: 'Describe the identified incidents of violations involving the rights of indigenous peoples.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-indigenous-4',
            question: 'List the locations of operations where indigenous peoples are present or affected by activities of the organization.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-indigenous-5',
            question: 'Report if the organization has been involved in a process of seeking free, prior and informed consent (FPIC) from indigenous peoples for any of the organization\'s activities, including, in each case: whether the process has been mutually accepted by the organization and the affected indigenous peoples; whether an agreement has been reached, and if so, if the agreement is publicly available.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-conflict-security': [
        {
            id: 'coal-security-1',
            question: 'List the locations of operations in areas of conflict',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-security-2',
            question: 'Describe the approach to ensuring respect for human rights by public and private security providers.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-anti-corruption': [
        {
            id: 'coal-corruption-1',
            question: 'Describe how potential impacts of corruption or risks of corruption are managed in the organization\'s procurement practices and throughout the supply chain.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-corruption-2',
            question: 'Describe the approach to contract transparency, including: whether contracts and licenses are made publicly and, if so, where they are published; if contracts or licenses are not publicly available, the reason for this and actions taken to make them public in the future.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-corruption-3',
            question: 'List the organization\'s beneficial owners and explain how the organization identifies the beneficial owners of business partners, including joint ventures and suppliers.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-payments-governments': [
        {
            id: 'coal-payments-1',
            question: 'Report the financial relationship between the government and the SOE.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-payments-2',
            question: 'Report a breakdown of the payments to governments levied at the project-level, by project and the following revenue streams, if applicable: The host government\'s production entitlement; National state-owned company production; Royalties; Dividends; Bonuses (e.g., signature, discovery, and production bonuses); License fees, rental fees, entry fees; and other considerations for licenses or concessions; Any other significant payments and material benefits to government.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-payments-3',
            question: 'Report the value of any thresholds that have been applied and any other contextual information necessary to understand how the project-level payments to governments reported have been compiled.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-payments-4',
            question: 'For coal purchased from the state or from third parties appointed by the state to sell on their behalf, report: volumes and types of coal purchased; full names of the buying entity and the recipient of the payment; payments made for the purchase.',
            type: 'text',
            answer: ''
        }
    ],

    'coal-public-policy': [
        {
            id: 'coal-policy-1',
            question: 'Describe the organization\'s stance on significant issues that are the focus of its participation in public policy development and lobbying; and any differences between these positions and its stated policies, goals, or other public positions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'coal-policy-2',
            question: 'Report whether the organization is a member of, or contributes to, any representative associations or committees that participate in public policy development and lobbying, including: the nature of this contribution; any differences between the organization\'s stated policies, goals, or other public positions on significant issues related to climate change, and the positions of the representative associations or committees.',
            type: 'text',
            answer: ''
        }
    ],

    // Agriculture, Aquaculture and Fishing Sector Disclosures
    'agriculture-emissions': [
        {
            id: 'agriculture-emissions-1',
            question: 'Report on gross direct (Scope 1) GHG emissions in metric tons of CO2 equivalent, include land use change emissions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-emissions-2',
            question: 'Report on gross other indirect (Scope 3) GHG emissions in metric tons of CO2 equivalent, include land use change emissions.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-climate-adaptation': [
        {
            id: 'agriculture-climate-1',
            question: 'Describe the climate change-related scenarios used for identifying the risks and opportunities posed by climate change.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-air-emissions': [
        {
            id: 'agriculture-air-1',
            question: 'Describe actions taken by the organization to prevent or mitigate potential negative impacts on local communities and workers from particulate matter (PM) emissions from coal dust.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-air-2',
            question: 'Describe actions taken to improve coal quality to reduce harmful air emissions in the use phase.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-biodiversity': [
        {
            id: 'agriculture-bio-1',
            question: 'Describe the approach to preventing and managing escapes of farmed aquatic organisms.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-bio-2',
            question: 'For each species of aquatic organisms produced, report: species scientific name; volume in metric tons; farming methods; production site.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-bio-3',
            question: 'For juvenile seeds stocks captured in the wild that are used as input to aquaculture production, report: species scientific name; volume in metric tons; fishing methods; locations of origin; stock status, including the stock status assessments or systems used.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-bio-4',
            question: 'Report the use of fishing products in feed, including the following: species scientific name; whether the whole fish or fish waste (trimmings, offcuts, and offal) is used; locations of origin; stock status, including the stock status assessments or systems used.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-bio-5',
            question: 'For each species of aquatic organisms caught or harvested, including non-target species, report: species scientific name; volume in metric tons; fishing methods; locations of origin; stock status, including the stock status assessments or systems used.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-ecosystem-conversion': [
        {
            id: 'agriculture-ecosystem-1',
            question: 'Describe policies or commitments to reduce or eliminate natural ecosystem conversion, including target and cut-off dates, for the following: the organization\'s own production; sourcing of terrestrial animal and fish feed; products sourced by the organization for aggregation, processing, or trade.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-ecosystem-2',
            question: 'Describe how the organization ensures that its suppliers comply with its natural ecosystem conversion policies and commitments, including through sourcing policies and contracts.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-ecosystem-3',
            question: 'Report the organization\'s participation in multi-stakeholder, landscape, or sectoral initiatives intended to reduce or eliminate natural ecosystem conversion.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-ecosystem-4',
            question: 'Describe the tools and systems used to monitor natural ecosystem conversion in the organization\'s activities, supply chain, and sourcing locations.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-ecosystem-5',
            question: 'Report the percentage of production volume from land owned, leased or managed by the organization determined to be deforestation- or conversion-free, by product, and describe the assessment methods used.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-ecosystem-6',
            question: 'For products sourced by the organization, report the following by product: the percentage of sourced volume determined to be deforestation- or conversion-free, and describe the assessment methods used; the percentage of sourced volume for which origins are not known to the point where it can be determined whether it is deforestation- or conversion-free, and describe actions taken to improve traceability.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-ecosystem-7',
            question: 'Report the size in hectares, the location, and the type of natural ecosystems converted since the cut-off date on land owned, leased, or managed by the organization.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-ecosystem-8',
            question: 'Report the size in hectares, the location, and the type of natural ecosystems converted since the cut-off date by suppliers or in sourcing locations.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-soil-health': [
        {
            id: 'agriculture-soil-1',
            question: 'Describe the soil management plan, including: a link to this plan if publicly available; the main threats to soil health identified and a description of the soil management practices used; the approach to input optimization, including the use of fertilizers.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-pesticides': [
        {
            id: 'agriculture-pesticides-1',
            question: 'Describe the pest management plan of the organization, including the rationale for the selection and application of pesticides and any other practices of pest control.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-pesticides-2',
            question: 'Describe actions taken to prevent, mitigate and/or remediate negative impacts associated with the use of extremely and highly hazardous pesticides.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-pesticides-3',
            question: 'Describe the actions, initiatives, or plans to switch to less hazardous pesticides and actions taken to optimize pest control practices.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-pesticides-4',
            question: 'Describe the training provided to workers on pest management and the application of pesticides.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-pesticides-5',
            question: 'Report the volume and intensity of pesticides used by the following toxicity hazard levels: Extremely hazardous; Highly hazardous; Moderately hazardous; Slightly hazardous; Unlikely to present an acute hazard.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-waste': [
        {
            id: 'agriculture-waste-1',
            question: 'Report a breakdown of the total weight of waste generated on vessels to which the International Convention for the Prevention of Pollution from Ships (MARPOL) is applicable by MARPOL categories in metric tons.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-waste-2',
            question: 'Describe the recovery and disposal operations used to manage each MARPOL category of waste.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-food-security': [
        {
            id: 'agriculture-food-security-1',
            question: 'Describe the effectiveness of actions and programs on food security at local, regional, national, or global levels.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-food-security-2',
            question: 'Report partnerships which the organization is part of that address food security, including engagement with governments.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-food-security-3',
            question: 'Describe policies or commitments to address food loss in the supply chain.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-food-security-4',
            question: 'Report the total weight of food loss in metric tons and the food loss percentage, by the organization\'s main products or product category, and describe the methodology used for this calculation.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-food-safety': [
        {
            id: 'agriculture-food-safety-1',
            question: 'Report the percentage of production volume from sites certified to internationally recognized food safety standards, and list these standards.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-food-safety-2',
            question: 'Report the number of recalls issued for food safety reasons and the total volume of products recalled.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-animal-welfare': [
        {
            id: 'agriculture-animal-1',
            question: 'Describe policies regarding processing of animal products, animal transportation, handling, housing and confinement, and slaughter, by species.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-animal-2',
            question: 'Describe the approach to animal health planning and involvement of veterinarians, including the approach to using anesthetic, antibiotic, anti inflammatory, hormone, and growth-promotion treatments, by species.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-animal-3',
            question: 'Describe commitments for responsible and prudent use of antibiotics (e.g., avoiding prophylactic use) and describe how compliance with these commitments is evaluated.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-animal-4',
            question: 'Describe the results of assessments and audits of animal health and welfare, by species.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-animal-5',
            question: 'Report the percentage of production volume from sites of the organization certified to third-party animal health and welfare standards, and list these standards.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-animal-6',
            question: 'Report the survival percentage of farmed aquatic animals and the main causes of mortality.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-land-resource-rights': [
        {
            id: 'agriculture-land-1',
            question: 'Describe commitments to respect land and natural resource rights (including customary, collective, and informal tenure rights) and report the extent to which the commitments apply to the organization\'s activities and to its business relationships.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-land-2',
            question: 'Describe how the commitments to respect land and natural resource rights are implemented with suppliers. Describe the approach to protecting human rights and land rights defenders from reprisals (i.e., non-retaliation for raising complaints or concerns).',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-land-3',
            question: 'List the locations of operations, where land and natural resource rights (including customary, collective, and informal tenure rights) may be affected by the organization\'s operations.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-land-4',
            question: 'Report the number, size in hectares, and location of operations where violations of land and natural resource rights (including customary, collective, and informal tenure rights) occurred and the groups of rightsholders affected.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-indigenous-rights': [
        {
            id: 'agriculture-indigenous-1',
            question: 'Describe the approach of engaging with indigenous peoples, including: how the organization seeks to ensure engagement is meaningful; how the organization seeks to ensure safe and equitable gender participation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-indigenous-2',
            question: 'Describe the identified incidents of violations involving the rights of indigenous peoples.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-indigenous-3',
            question: 'List the locations of operations where indigenous peoples are present or affected by activities of the organization.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-indigenous-4',
            question: 'Report if the organization has been involved in a process of seeking free, prior and informed consent (FPIC) from indigenous peoples for any of the organization\'s activities, including, in each case: whether the process has been mutually accepted by the organization and the affected indigenous peoples; how the organization ensured that the constituent elements of FPIC have been implemented as part of the process; whether an agreement has been reached, and if so, if the agreement is publicly available.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-non-discrimination': [
        {
            id: 'agriculture-non-discrimination-1',
            question: 'Report the ratio of the basic salary and remuneration of women to men for workers who are not employees and whose work is controlled by the organization.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-non-discrimination-2',
            question: 'Describe any differences in employment terms and approach to compensation based on workers\' nationality or migrant status, by location of operations.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-ohs': [
        {
            id: 'agriculture-ohs-1',
            question: 'Describe policies on maximum working hours and minimum hours of rest for workers on fishing vessels and the approach to limiting worker fatigue.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-ohs-2',
            question: 'Describe any occupational health services\' functions that specifically address the occupational health and safety risks for workers aboard fishing vessels, including workers operating in high seas, and explain how the organization facilitates workers\' access to these services.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-conflict-security': [
        {
            id: 'agriculture-security-1',
            question: 'List the locations of operations in areas of conflict',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-security-2',
            question: 'Describe the approach to ensuring respect for human rights by public and private security providers.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-employment-practices': [
        {
            id: 'agriculture-employment-1',
            question: 'Describe policies or commitments regarding recruitment of workers, including: whether the organization has an ethical recruitment policy and, if so, a link to this policy if publicly available; whether these policies and commitments cover the approach to recruitment fees; whether these policies and commitments prohibit the withholding of identity documents, such as passports; whether under these policies workers are provided with written contracts in a language understood by the worker; whether these policies and commitments apply to employment agencies used to recruit workers; how instances of non-compliance with these policies and commitments are identified and addressed.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-employment-2',
            question: 'Describe the approach to worker compensation, including: whether it is based on bonuses and piece rates, and any deductions or withholdings from compensation; the approach to in-kind payments, including the percentage of remuneration paid in kind at significant locations of operation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-employment-3',
            question: 'Describe the approach to actions taken to determine and address situations where work undertaken within the supply chain does not take place within appropriate institutional and legal frameworks, including: situations where persons working for suppliers are not provided the social and labor protection that they are entitled to receive by national labor law; situations where working conditions in the organization\'s supply chain do not meet international labor standards or national labor law; situations of disguised employment relationships where workers in the organization\'s supply chain are falsely considered to be self-employed or where there is no legally recognized employer; situations where work undertaken in the organization\'s supply chain is not subject to legally recognized contracts.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-living-income': [
        {
            id: 'agriculture-living-1',
            question: 'Describe commitments related to providing a living income or paying a living wage.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-living-2',
            question: 'Describe the methodology used for defining living income or living wage at significant locations of operation and report whether this has involved consultation with and participation of local stakeholders, including trade unions and employer organizations.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-living-3',
            question: 'Describe how sourcing, pricing, and remuneration policies take living income or living wage into account, including how living income is considered when setting product prices.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-living-4',
            question: 'Describe the tools and systems used to monitor wages paid by suppliers.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-living-5',
            question: 'Report the percentage of employees and workers who are not employees and whose work is controlled covered by collective bargaining agreements that have terms related to wage levels and frequency of wage payments at significant locations of operation.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-living-6',
            question: 'Report the percentage of employees and workers who are not employees and whose work is controlled paid above living wage, with a breakdown by gender.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-economic-inclusion': [
        {
            id: 'agriculture-economic-1',
            question: 'Describe actions taken to support the economic inclusion of farmers and fishers, and their communities (e.g., direct support through investments, partnerships, or training) and the effectiveness of these actions (e.g., increased yields or productivity, number of farmers or fishers reached, percentage of products sourced from small producers).',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-economic-2',
            question: 'Describe actions taken to identify and adjust the sourcing practices of the organization that cause or contribute to negative impacts on economic inclusion of farmers and fishers in the supply chain.',
            type: 'text',
            answer: ''
        }
    ],

    'agriculture-supply-chain': [
        {
            id: 'agriculture-supply-1',
            question: 'Describe the rationale and methodology for tracing the source, origin, or production conditions of the products sourced by the organization (such as raw materials and production inputs purchased).',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-supply-2',
            question: 'Describe policies, assurance schemes, and risk assessment processes related to illegal, unreported, and unregulated (IUU) fishing.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-supply-3',
            question: 'List initiatives and partnerships intended to help address illegal, unreported, and unregulated (IUU) fishing that the organization participates in.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-supply-4',
            question: 'Describe the level of traceability in place for each product sourced, for example, whether the product can be traced to the national, regional, or local level, or a specific point of origin (e.g., farms, hatcheries, and feed mill levels).',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-supply-5',
            question: 'Report the percentage of sourced volume certified to internationally recognized standards that trace the path of products through the supply chain, by product and list these standards.',
            type: 'text',
            answer: ''
        },
        {
            id: 'agriculture-supply-6',
            question: 'Describe improvement projects to get suppliers certified to internationally recognized standards that trace the path of products through the supply chain to ensure that all sourced volume is certified.',
            type: 'text',
            answer: ''
        }
    ],

    // SASB Consumer Goods - Apparel, Accessories & Footwear Sector Questions
    'sasb-chemical-management': [
        {
            id: 'sasb-cg-aa-250a.1-1',
            question: 'What formal chemical management programs or policies do you have in place?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.1-2',
            question: 'How do you assess and prioritize chemicals of concern in your products?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.1-3',
            question: 'What processes do you use to identify, evaluate, and restrict harmful chemicals?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.1-4',
            question: 'Do you maintain a Manufacturing Restricted Substances List (MRSL) or similar?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.1-5',
            question: 'How do you ensure supplier compliance with chemical restrictions?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.2-1',
            question: 'What percentage of your products undergo chemical testing for restricted substances?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.2-2',
            question: 'How frequently do you test products for compliance with chemical restrictions?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.2-3',
            question: 'What third-party certifications or standards do you follow (e.g., OEKO-TEX, GREENGUARD)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.2-4',
            question: 'How do you verify that suppliers meet your chemical management requirements?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-250a.2-5',
            question: 'What actions do you take when non-compliance is identified?',
            type: 'text',
            answer: ''
        }
    ],

    'sasb-environmental-supply-chain': [
        {
            id: 'sasb-cg-aa-430a.1-1',
            question: 'How do you assess environmental impacts across your supply chain (water, energy, waste, emissions)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.1-2',
            question: 'What environmental standards or requirements do you impose on suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.1-3',
            question: 'Do you conduct environmental audits of supplier facilities?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.1-4',
            question: 'How do you prioritize suppliers for environmental improvement initiatives?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.1-5',
            question: 'What environmental management systems do you require from key suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.2-1',
            question: 'What percentage of your suppliers have been assessed for environmental impacts?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.2-2',
            question: 'How many supplier facilities have achieved environmental certifications (ISO 14001, etc.)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.2-3',
            question: 'What percentage of your supply chain has been audited for environmental compliance in the past year?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.2-4',
            question: 'How do you measure and track environmental improvements among suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.2-5',
            question: 'What corrective action plans have been implemented for environmental non-compliance?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.3-1',
            question: 'What are the most significant environmental risks you have identified in your supply chain?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.3-2',
            question: 'How do you assess and rank environmental risks by geography, supplier type, or production process?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.3-3',
            question: 'What criteria do you use to prioritize suppliers for environmental improvement programs?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.3-4',
            question: 'How do you integrate environmental considerations into supplier selection and evaluation?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430a.3-5',
            question: 'What long-term environmental goals have you set for your supply chain?',
            type: 'text',
            answer: ''
        }
    ],

    'sasb-labor-conditions': [
        {
            id: 'sasb-cg-aa-430b.1-1',
            question: 'What labor standards and codes of conduct do you maintain for suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.1-2',
            question: 'How do you monitor compliance with labor standards across your supply chain?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.1-3',
            question: 'What is the frequency and scope of labor audits conducted at supplier facilities?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.1-4',
            question: 'How do you address issues related to working hours, wages, and working conditions?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.1-5',
            question: 'What grievance mechanisms are available to workers in your supply chain?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.2-1',
            question: 'How many supplier facilities were audited for labor conditions in the reporting period?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'Number of Facilities Audited', 'Total Supplier Facilities', 'Percentage Audited'],
            tableRows: [
                ['Current Year', '', '', ''],
                ['Previous Year', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-430b.2-2',
            question: 'What percentage of audited facilities had non-conformances related to labor conditions?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.2-3',
            question: 'What are the most common types of labor violations identified?',
            type: 'table',
            tableHeaders: ['Type of Violation', 'Number of Incidents', 'Percentage of Total Violations', 'Severity Level'],
            tableRows: [
                ['Working Hours Violations', '', '', ''],
                ['Wage and Compensation Issues', '', '', ''],
                ['Health and Safety Violations', '', '', ''],
                ['Freedom of Association Issues', '', '', ''],
                ['Other', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-430b.2-4',
            question: 'How many corrective action plans were issued and what was the completion rate?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'CAPs Issued', 'CAPs Completed', 'Completion Rate (%)', 'Average Days to Complete'],
            tableRows: [
                ['Current Year', '', '', '', ''],
                ['Previous Year', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-430b.2-5',
            question: 'Have you terminated relationships with suppliers due to persistent labor violations?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.3-1',
            question: 'What constitutes a "priority" non-conformance in your labor monitoring system?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.3-2',
            question: 'What is your priority non-conformance rate for labor conditions (percentage of audits)?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'Total Audits Conducted', 'Priority Non-Conformances', 'Priority Non-Conformance Rate (%)'],
            tableRows: [
                ['Current Year', '', '', ''],
                ['Previous Year', '', '', ''],
                ['Two Years Ago', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-430b.3-3',
            question: 'How has this rate changed over time and what factors contributed to changes?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.3-4',
            question: 'What specific actions have you taken to reduce priority non-conformances?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-430b.3-5',
            question: 'How do you ensure sustained improvement in labor conditions among suppliers?',
            type: 'text',
            answer: ''
        }
    ],

    'sasb-raw-materials': [
        {
            id: 'sasb-cg-aa-440a.1-1',
            question: 'What are your priority raw materials and how do you define them?',
            type: 'table',
            tableHeaders: ['Priority Raw Material', 'Definition/Criteria', 'Annual Volume/Spend', 'Key Suppliers', 'Geographic Regions'],
            tableRows: [
                ['Cotton', '', '', '', ''],
                ['Polyester', '', '', '', ''],
                ['Leather', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-440a.1-2',
            question: 'How do you assess environmental and social risks in the sourcing of these materials?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-440a.1-3',
            question: 'What specific risks have you identified (deforestation, water scarcity, labor issues, etc.)?',
            type: 'table',
            tableHeaders: ['Risk Category', 'Specific Risk', 'Raw Materials Affected', 'Geographic Regions', 'Mitigation Strategy'],
            tableRows: [
                ['Environmental', 'Water scarcity', '', '', ''],
                ['Environmental', 'Deforestation', '', '', ''],
                ['Social', 'Child labor', '', '', ''],
                ['Social', 'Worker safety', '', '', ''],
                ['Other', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-440a.1-4',
            question: 'What due diligence processes do you have for raw material suppliers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-440a.1-5',
            question: 'How do you trace materials back to their origin or source?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-440a.2-1',
            question: 'What percentage of your priority raw materials are certified to third-party environmental and/or social standards?',
            type: 'table',
            tableHeaders: ['Priority Raw Material', 'Total Volume/Spend', 'Certified Volume/Spend', 'Percentage Certified (%)', 'Certification Standard(s)'],
            tableRows: [
                ['Cotton', '', '', '', ''],
                ['Polyester', '', '', '', ''],
                ['Leather', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-440a.2-2',
            question: 'Which specific certifications do you recognize or require (e.g., Better Cotton Initiative, Forest Stewardship Council, Global Organic Textile Standard)?',
            type: 'table',
            tableHeaders: ['Certification/Standard', 'Raw Materials Covered', 'Recognized/Required', 'Current Adoption Rate (%)', 'Target Adoption Rate (%)'],
            tableRows: [
                ['Better Cotton Initiative (BCI)', '', '', '', ''],
                ['Global Organic Textile Standard (GOTS)', '', '', '', ''],
                ['Forest Stewardship Council (FSC)', '', '', '', ''],
                ['Cradle to Cradle Certified', '', '', '', ''],
                ['OEKO-TEX Standards', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-440a.2-3',
            question: 'How do you verify and track certified materials throughout your supply chain?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-440a.2-4',
            question: 'What are your targets for increasing the use of certified sustainable materials?',
            type: 'table',
            tableHeaders: ['Raw Material', 'Current Certified %', '2025 Target %', '2030 Target %', 'Key Initiatives'],
            tableRows: [
                ['Cotton', '', '', '', ''],
                ['Polyester', '', '', '', ''],
                ['Leather', '', '', '', ''],
                ['Other (specify)', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-440a.2-5',
            question: 'How do you work with suppliers to increase adoption of third-party standards?',
            type: 'text',
            answer: ''
        }
    ],

    'sasb-activity-metrics': [
        {
            id: 'sasb-cg-aa-000.a-1',
            question: 'Tier 1 Supplier Facilities: How many facilities directly supply finished goods to your company?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'Total Tier 1 Facilities', 'Manufacturing Facilities', 'Distribution Centers', 'Other Facilities'],
            tableRows: [
                ['Current Year', '', '', '', ''],
                ['Previous Year', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-000.a-2',
            question: 'Beyond Tier 1 Supplier Facilities: How many facilities are in your extended supply chain (Tier 2, 3, etc.)?',
            type: 'table',
            tableHeaders: ['Reporting Period', 'Tier 2 Facilities', 'Tier 3 Facilities', 'Beyond Tier 3', 'Total Beyond Tier 1'],
            tableRows: [
                ['Current Year', '', '', '', ''],
                ['Previous Year', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-000.a-3',
            question: 'How do you define and categorize different supplier tiers?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-000.a-4',
            question: 'What percentage of your total procurement spend comes from each tier?',
            type: 'table',
            tableHeaders: ['Supplier Tier', 'Procurement Spend ($)', 'Percentage of Total Spend (%)', 'Number of Suppliers'],
            tableRows: [
                ['Tier 1', '', '', ''],
                ['Tier 2', '', '', ''],
                ['Tier 3+', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-000.a-5',
            question: 'How has your supplier network changed in size over the reporting period?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-000.b-1',
            question: 'Total Product Units Sold: What is the total number of individual product units sold during the reporting period?',
            type: 'table',
            tableHeaders: ['Product Category', 'Units Sold (Current Year)', 'Units Sold (Previous Year)', 'Change (%)', 'Unit Definition'],
            tableRows: [
                ['Apparel', '', '', '', ''],
                ['Accessories', '', '', '', ''],
                ['Footwear', '', '', '', ''],
                ['Total', '', '', '', '']
            ],
            answer: []
        },
        {
            id: 'sasb-cg-aa-000.b-2',
            question: 'How do you define and count product units (per item, per SKU, etc.)?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-000.b-3',
            question: 'What product categories are included in this count?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-000.b-4',
            question: 'How has your sales volume changed compared to previous reporting periods?',
            type: 'text',
            answer: ''
        },
        {
            id: 'sasb-cg-aa-000.b-5',
            question: 'What factors contributed to changes in sales volume?',
            type: 'text',
            answer: ''
        }
    ]
};

// Add the management templates to the main questions database
Object.assign(griQuestionsDB, griManagementTemplates);

// Add the topic disclosure questions to the main questions database
Object.assign(griQuestionsDB, griTopicDisclosures);
