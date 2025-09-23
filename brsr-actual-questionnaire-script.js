// BRSR Actual Questionnaire Script
// This handles the complete BRSR questionnaire interface with all sections and questions

// BRSR Complete Data Structure
const brsrData = {
    'section-a': {
        name: 'Section A: General Disclosures',
        subsections: {
            'a1': 'A.1 Details of the listed entity',
            'a2': 'A.2 Products/services',
            'a3': 'A.3 Operations',
            'a4': 'A.4 Employees & Workers',
            'a5': 'A.5 Holding, Subsidiary and Associate Companies (including joint ventures)',
            'a6': 'A.6 CSR Details',
            'a7': 'A.7 Transparency and Disclosures Compliances'
        }
    },
    'section-b': {
        name: 'Section B: Management and Process Disclosures',
        subsections: {
            'b1': 'B.1 Policy and management processes',
            'b2': 'B.2 Governance, leadership, and oversight'
        }
    },
    'section-c': {
        name: 'Section C: Principle-wise Performance Disclosure',
        subsections: {
            'p1': 'PRINCIPLE 1: Businesses should conduct and govern themselves with integrity, and in a manner that is Ethical, Transparent and Accountable',
            'p2': 'PRINCIPLE 2: Businesses should provide goods and services in a manner that is sustainable and safe',
            'p3': 'PRINCIPLE 3: Businesses should respect and promote the well-being of all employees, including those in their value chains',
            'p4': 'PRINCIPLE 4: Businesses should respect the interests of and be responsive to all its stakeholders',
            'p5': 'PRINCIPLE 5: Businesses should respect and promote human rights',
            'p6': 'PRINCIPLE 6: Businesses should respect and make efforts to protect and restore the environment',
            'p7': 'PRINCIPLE 7: Businesses, when engaging in influencing public and regulatory policy, should do so in a manner that is responsible and transparent',
            'p8': 'PRINCIPLE 8: Businesses should promote inclusive growth and equitable development',
            'p9': 'PRINCIPLE 9: Businesses should engage with and provide value to their consumers in a responsible manner'
        }
    }
};

// Principle subsections for Section C
const principleSubsections = {
    'p1': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    },
    'p2': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    },
    'p3': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    },
    'p4': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    },
    'p5': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    },
    'p6': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    },
    'p7': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    },
    'p8': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    },
    'p9': {
        'essential': 'Essential Indicators',
        'leadership': 'Leadership Indicators'
    }
};

// BRSR Questions Database - Section A
const brsrQuestionsDB = {
    // A.1 Details of the listed entity
    'a1': [
        {
            id: 'a1-1',
            question: 'Corporate Identification Number (CIN):',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-2',
            question: 'Name of the Company:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-3',
            question: 'Year of Incorporation:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-4',
            question: 'Registered Office Address:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-5',
            question: 'Corporate Office Address:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-6',
            question: 'Email ID:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-7',
            question: 'Telephone:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-8',
            question: 'Website:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-9',
            question: 'Financial Year for which reporting is being done:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-10',
            question: 'Name of the Stock Exchange(s) where shares are listed: ☐ BSE ☐ NSE ☐ Others:',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-11',
            question: 'Paid-up Capital (₹):',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-12',
            question: 'Name and contact details (telephone, email address) of the person who may be contacted in case of any queries on the BRSR report:',
            type: 'table',
            tableHeaders: ['Name', 'Designation', 'Telephone', 'Email'],
            answer: '',
            tableData: [
                ['', '', '', '']
            ]
        },
        {
            id: 'a1-13',
            question: 'Reporting boundary: ☐ Are the disclosures under this report made on a standalone basis? ☐ Are the disclosures under this report made on a consolidated basis?',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-14',
            question: 'Name of assurance provider',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-15a',
            question: 'Type of Assurance Obtained or Assurance Scope (Limited/Reasonable/Other):',
            type: 'text',
            answer: ''
        },
        {
            id: 'a1-15b',
            question: 'Assurance Standard (e.g., ISAE 3000, AA1000):',
            type: 'text',
            answer: ''
        }
    ],

    // A.2 Products/services
    'a2': [
        {
            id: 'a2-1',
            question: 'Details of business activities (accounting for 90% of the turnover):',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Description of Main Activity', 'Description of Business Activity', '% of Turnover of the entity'],
            answer: '',
            tableData: [
                ['1', '', '', ''],
                ['2', '', '', ''],
                ['3', '', '', '']
            ]
        },
        {
            id: 'a2-2',
            question: 'Products sold / services offered by the entity: Top products/services that account for 90% of turnover (in descending order):',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Name of the Product/Service', 'NIC Code', 'Turnover (in cr.) FY ___', '% of Total Turnover'],
            answer: '',
            tableData: [
                ['1', '', '', '', ''],
                ['2', '', '', '', ''],
                ['3', '', '', '', ''],
                ['4', '', '', '', ''],
                ['5', '', '', '', '']
            ]
        }
    ],

    // A.3 Operations
    'a3': [
        {
            id: 'a3-1',
            question: 'Number of locations where plants and/or operations/offices of the entity are situated:',
            type: 'table',
            tableHeaders: ['Location', 'Number of Plants', 'Number of Offices', 'Total'],
            answer: '',
            tableData: [
                ['National (In India)', '', '', ''],
                ['International (Outside India)', '', '', '']
            ]
        },
        {
            id: 'a3-2',
            question: 'Markets served by the entity-Number of locations:',
            type: 'table',
            tableHeaders: ['Category', 'Number'],
            answer: '',
            tableData: [
                ['National (No. of States)', ''],
                ['International (No. of Countries)', '']
            ]
        },
        {
            id: 'a3-3',
            question: 'What is the contribution of exports as a percentage of the total turnover of the entity?',
            type: 'text',
            answer: ''
        },
        {
            id: 'a3-4',
            question: 'A brief on types of customers: ☐ B2B ☐ B2C ☐ Government ☐ Others',
            type: 'text',
            answer: ''
        }
    ],

    // A.4 Employees & Workers
    'a4': [
        {
            id: 'a4-1',
            question: 'Details of employees and workers- Employees (including differently abled):',
            type: 'table',
            tableHeaders: ['Category', 'Total (A)', 'Male', 'Female', 'Others'],
            answer: '',
            tableData: [
                ['', 'No. (B)', '% (B/A)', 'No. (C)', '% (C/A)', 'No. (D)', '% (D/A)'],
                ['Permanent (E)', '', '', '', '', '', ''],
                ['Other than Permanent (F)', '', '', '', '', '', ''],
                ['Total employees (E+F)', '', '', '', '', '', '']
            ]
        },
        {
            id: 'a4-2',
            question: 'Details of employees and workers- Workers (including differently abled):',
            type: 'table',
            tableHeaders: ['Category', 'Total (A)', 'Male', 'Female', 'Others'],
            answer: '',
            tableData: [
                ['', 'No. (B)', '% (B/A)', 'No. (C)', '% (C/A)', 'No. (D)', '% (D/A)'],
                ['Permanent (G)', '', '', '', '', '', ''],
                ['Other than Permanent (H)', '', '', '', '', '', ''],
                ['Total Workers (G+H)', '', '', '', '', '', '']
            ]
        },
        {
            id: 'a4-3',
            question: 'Details of employees and workers- Differently abled employees and workers:',
            type: 'table',
            tableHeaders: ['Category', 'Total (A)', 'Male', 'Female'],
            answer: '',
            tableData: [
                ['', 'No. (B)', '% (B/A)', 'No. (C)', '% (C/A)'],
                ['Employees', '', '', '', ''],
                ['Permanent (D)', '', '', '', ''],
                ['Other than Permanent (E)', '', '', '', ''],
                ['Total employees (D+E)', '', '', '', ''],
                ['Workers', '', '', '', ''],
                ['Permanent (F)', '', '', '', ''],
                ['Other than Permanent (G)', '', '', '', ''],
                ['Total Workers (F+G)', '', '', '', '']
            ]
        },
        {
            id: 'a4-4',
            question: 'Participation/Inclusion/Representation of women:',
            type: 'table',
            tableHeaders: ['Category', 'Total (A)', 'Male', 'Female', '% of Female (B/A)'],
            answer: '',
            tableData: [
                ['Board of Directors', '', '', '', ''],
                ['Key Management Personnel', '', '', '', '']
            ]
        },
        {
            id: 'a4-5',
            question: 'Turnover rate for permanent employees and workers: Formula: (No. of persons who left × 100) / Average no. of persons employed',
            type: 'table',
            tableHeaders: ['Category', 'FY _____ (Turnover %)', 'FY _____ (Turnover %)'],
            answer: '',
            tableData: [
                ['Permanent Employees - Male', '', ''],
                ['Permanent Employees - Female', '', ''],
                ['Permanent Workers - Male', '', ''],
                ['Permanent Workers - Female', '', '']
            ]
        }
    ],

    // A.5 Holding, Subsidiary and Associate Companies
    'a5': [
        {
            id: 'a5-1',
            question: 'Names of holding / subsidiary / associate companies / joint ventures:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Name of the holding / subsidiary / associate companies / joint ventures (A)', 'CIN/GLN', 'Indicate whether: Holding/Subsidiary/Associate/JV', '% of Shares Held', 'Does the entity indicated at column A, participate in the Business Responsibility initiatives of the listed entity? (Yes/No)'],
            answer: '',
            tableData: [
                ['1', '', '', '', '', ''],
                ['2', '', '', '', '', ''],
                ['3', '', '', '', '', '']
            ]
        }
    ],

    // A.6 CSR Details
    'a6': [
        {
            id: 'a6-1',
            question: 'Whether CSR is applicable as per section 135 of Companies Act, 2013: ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'a6-2',
            question: 'Turnover (₹):',
            type: 'text',
            answer: ''
        },
        {
            id: 'a6-3',
            question: 'Net worth (₹):',
            type: 'text',
            answer: ''
        }
    ],

    // A.7 Transparency and Disclosures Compliances
    'a7': [
        {
            id: 'a7-1',
            question: 'Complaints/Grievances on any of the Principles (Principles 1 to 9) under the National Guidelines on Responsible Business Conduct:',
            type: 'table',
            tableHeaders: ['Stakeholder group from whom complaint is received', 'Do you have a grievance redressal mechanism? (Yes/No)', 'If Yes, link for policy', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Number of complaints filed during the year', 'Number of complaints pending resolution at close of the year', 'Remarks', 'Number of complaints filed during the year', 'Number of complaints pending resolution at close of the year', 'Remarks'],
                ['Communities', '', '', '', '', '', ''],
                ['Investors', '', '', '', '', '', ''],
                ['Shareholders', '', '', '', '', '', ''],
                ['Employees & Workers', '', '', '', '', '', ''],
                ['Customers', '', '', '', '', '', ''],
                ['Value Chain Partners', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', '']
            ]
        },
        {
            id: 'a7-2',
            question: 'Overview of material responsible business conduct and sustainability issues:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Material Issue Identified', 'Indicate whether risk or opportunity (R/O)', 'Rationale for identifying the risk/opportunity', 'In case of risk, approach to adapt/mitigate', 'Financial implications (Indicate positive/negative impact)'],
            answer: '',
            tableData: [
                ['1', '', '', '', '', ''],
                ['2', '', '', '', '', ''],
                ['3', '', '', '', '', '']
            ]
        }
    ],

    // B.1 Policy and management processes
    'b1': [
        {
            id: 'b1-1',
            question: 'Whether your entity\'s policy/policies cover each principle and its core elements of the NGRBCs. (Yes/No)?',
            type: 'table',
            tableHeaders: ['Sr. No.', 'NGRBC Principle', 'Do you have a policy? (Yes/No)', 'If Yes, has policy been approved by Board? (Yes/No)', 'Web Link'],
            answer: '',
            tableData: [
                ['P1', 'Ethics, Transparency & Accountability', '', '', ''],
                ['P2', 'Product Lifecycle Sustainability', '', '', ''],
                ['P3', 'Employee Well-being', '', '', ''],
                ['P4', 'Stakeholder Engagement', '', '', ''],
                ['P5', 'Human Rights', '', '', ''],
                ['P6', 'Environment Protection', '', '', ''],
                ['P7', 'Policy Advocacy', '', '', ''],
                ['P8', 'Inclusive Growth', '', '', ''],
                ['P9', 'Customer Value', '', '', '']
            ]
        },
        {
            id: 'b1-2',
            question: 'Whether the entity has translated the policy into procedures? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'b1-3',
            question: 'Do the enlisted policies extend to your value chain partners? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'b1-4',
            question: 'Name of the national and international codes/certifications/labels/standards (e.g., Forest Stewardship Council, Fairtrade, Rainforest Alliance, Trustea) standards (e.g., SA 8000, OHSAS, ISO, BIS) adopted by your entity and mapped to each principle:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Code/Certification/Standard', 'Coverage (National/International)', 'Covers which NGRBC Principles?'],
            answer: '',
            tableData: [
                ['1', '', '', ''],
                ['2', '', '', ''],
                ['3', '', '', ''],
                ['4', '', '', ''],
                ['5', '', '', '']
            ]
        },
        {
            id: 'b1-5',
            question: 'Specific commitments, goals and targets set by the entity with defined timelines, if any: (Use separate sections for each principle as applicable)',
            type: 'text',
            answer: ''
        },
        {
            id: 'b1-6',
            question: 'Performance of the entity against the specific commitments, goals and targets along-with reasons in case the same are not met:',
            type: 'text',
            answer: ''
        }
    ],

    // B.2 Governance, leadership, and oversight
    'b2': [
        {
            id: 'b2-1',
            question: 'Statement by director responsible for the business responsibility report, highlighting ESG related challenges, targets and achievements (listed entity has flexibility regarding the placement of this disclosure)',
            type: 'text',
            answer: ''
        },
        {
            id: 'b2-2',
            question: 'Details of the highest authority responsible for implementation and oversight of the Business Responsibility policy(ies):',
            type: 'text',
            answer: ''
        },
        {
            id: 'b2-3',
            question: 'Does the entity have a specified Committee of the Board/Director responsible for decision making on sustainability related issues? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'b2-4',
            question: 'If yes, provide details:',
            type: 'table',
            tableHeaders: ['Name', 'DIN', 'Category (Chairperson/Executive Director/Non-Executive Director/Independent Director)'],
            answer: '',
            tableData: [
                ['', '', ''],
                ['', '', ''],
                ['', '', ''],
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'b2-5',
            question: 'Details of Review of NGRBCs by the Company- Indicate whether review was undertaken by Director/ Committee of the Board/ Any other Committee',
            type: 'table',
            tableHeaders: ['Subject for Review', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
            answer: '',
            tableData: [
                ['Performance against above policies and follow up action', '', '', '', '', '', '', '', '', ''],
                ['Compliance with statutory requirements of relevance to the principles, and, rectification of any non-compliances', '', '', '', '', '', '', '', '', '']
            ]
        },
        {
            id: 'b2-6',
            question: 'Details of Review of NGRBCs by the Company- Frequency (Annually/ Half yearly/ Quarterly/ Any other – please specify)',
            type: 'table',
            tableHeaders: ['Subject for Review', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
            answer: '',
            tableData: [
                ['Performance against above policies and follow up action', '', '', '', '', '', '', '', '', ''],
                ['Compliance with statutory requirements of relevance to the principles, and, rectification of any non-compliances', '', '', '', '', '', '', '', '', '']
            ]
        },
        {
            id: 'b2-7',
            question: 'Has the entity carried out independent assessment/ evaluation of the working of its policies for each of the principles by an external agency? (Yes/No). If yes, provide name of the agency.',
            type: 'table',
            tableHeaders: ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
            answer: '',
            tableData: [
                ['', '', '', '', '', '', '', '', '']
            ]
        },
        {
            id: 'b2-8',
            question: 'If answer to question 11 above is "No" i.e. not all Principles are covered by a policy, reasons to be stated:',
            type: 'table',
            tableHeaders: ['Questions', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
            answer: '',
            tableData: [
                ['The entity does not consider the principles material to its business (Yes/No)', '', '', '', '', '', '', '', '', ''],
                ['The entity is not at a stage where it is in a position to formulate and implement the policies on specified principles (Yes/No)', '', '', '', '', '', '', '', '', ''],
                ['The entity does not have the financial or human and technical resources available for the task (Yes/No)', '', '', '', '', '', '', '', '', ''],
                ['It is planned to be done in the next financial year (Yes/No)', '', '', '', '', '', '', '', '', ''],
                ['Any other reason (please specify)', '', '', '', '', '', '', '', '', '']
            ]
        }
    ],

    // Section C: Principle-wise Performance Disclosure
    // PRINCIPLE 1: Ethics, Transparency and Accountability
    'p1-essential': [
        {
            id: 'p1-e1',
            question: 'Percentage coverage by training and awareness programmes on any of the principles during the financial year:',
            type: 'table',
            tableHeaders: ['Stakeholder Group', 'Board of Directors', 'Key Managerial Personnel', 'Employees other than BoD and KMPs', 'Workers'],
            answer: '',
            tableData: [
                ['% of persons in respective category covered by awareness programme', '', '', '', ''],
                ['Total number of training and awareness programmes held', '', '', '', ''],
                ['Topic/principles covered under the training and its impact', '', '', '', '']
            ]
        },
        {
            id: 'p1-e2',
            question: 'Details of fines/penalties/punishment/award/compounding fees/settlement amount paid in proceedings (Monetary):',
            type: 'table',
            tableHeaders: ['NGRBC Principle', 'Name of the regulatory/enforcement agencies/judicial institutions', 'Amount (₹)', 'Brief of the Case', 'Has an appeal been preferred? (Yes/No)'],
            answer: '',
            tableData: [
                ['Penalty/Fine', '', '', '', ''],
                ['Settlement', '', '', '', ''],
                ['Compounding fee', '', '', '', '']
            ]
        },
        {
            id: 'p1-e3',
            question: 'Details of fines/penalties/punishment/award/compounding fees/settlement amount paid in proceedings (Non-Monetary):',
            type: 'table',
            tableHeaders: ['NGRBC Principle', 'Name of the regulatory/enforcement agencies/judicial institutions', 'Brief of the Case', 'Has an appeal been preferred? (Yes/No)'],
            answer: '',
            tableData: [
                ['Imprisonment', '', '', ''],
                ['Punishment', '', '', '']
            ]
        },
        {
            id: 'p1-e4',
            question: 'Of the instances disclosed in Question 2. above, details of the Appeal/Revision preferred in cases where monetary or non-monetary action has been appealed.',
            type: 'table',
            tableHeaders: ['Case Details', 'Name of the regulatory/enforcement agencies/judicial institutions'],
            answer: '',
            tableData: [
                ['', '']
            ]
        },
        {
            id: 'p1-e5',
            question: 'Does the entity have an anti-corruption or anti-bribery policy? ☐ Yes ☐ No. If yes, provide web-link.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p1-e6',
            question: 'Number of Directors/KMPs/Employees/Workers against whom disciplinary action was taken by any law enforcement agency for the charges of bribery/corruption:',
            type: 'table',
            tableHeaders: ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Directors', '', ''],
                ['KMPs', '', ''],
                ['Employees', '', ''],
                ['Workers', '', '']
            ]
        },
        {
            id: 'p1-e7',
            question: 'Details of complaints with regard to conflict of interest:',
            type: 'table',
            tableHeaders: ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Number', 'Remarks', 'Number', 'Remarks'],
                ['Number of complaints received in relation to issues of Conflict of Interest of the Directors', '', '', '', ''],
                ['Number of complaints received in relation to issues of Conflict of Interest of the KMPs', '', '', '', '']
            ]
        },
        {
            id: 'p1-e8',
            question: 'Provide details of any corrective action taken or underway on issues related to fines/penalties/action taken by regulators/law enforcement agencies/judicial institutions, on cases of corruption and conflicts of interest.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p1-e9',
            question: 'Number of days of accounts payables ((Accounts payable *365) / Cost of goods/services procured) in the following format:',
            type: 'table',
            tableHeaders: ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Number of days of accounts payables', '', '']
            ]
        },
        {
            id: 'p1-e10',
            question: 'Open-ness of business: Provide details of concentration of purchases and sales with trading houses, dealers, and related parties along-with loans and advances & investments, with related parties, in the following format:',
            type: 'table',
            tableHeaders: ['Parameter', 'Metrics', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Concentration of purchases', 'a. Purchases from trading houses as a % of total purchases', '', ''],
                ['', 'b. Number of trading houses where purchases are made from', '', ''],
                ['', 'c. Purchases from top 10 trading houses as % of total purchases from trading houses', '', ''],
                ['Concentration of sales', 'a. Sales to dealers/ distributors as % of total sales', '', ''],
                ['', 'b. Number of dealers / distributors to whom sales are made', '', ''],
                ['', 'c. Sales to top 10 dealers / distributors as % of total sales to dealers / distributors', '', ''],
                ['Share of RPTs in', 'a. Purchases (Purchases with related parties/ Total Purchases)', '', ''],
                ['', 'b. Sales (Sales to related parties/ Total Sales)', '', ''],
                ['', 'c. Loans & Advances (Loans & Advances given to related parties/ Total Loans & Advances)', '', ''],
                ['', 'd. Investments (Investments in related parties/ Total Investments)', '', '']
            ]
        }
    ],

    'p1-leadership': [
        {
            id: 'p1-l1',
            question: 'Awareness programmes conducted for value chain partners on any of the Principles during the financial year:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p1-l2',
            question: 'Does the entity have processes in place to avoid/ manage conflict of interests involving members of the Board?: ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        }
    ],

    // PRINCIPLE 2: Product Lifecycle Sustainability
    'p2-essential': [
        {
            id: 'p2-e1',
            question: 'Percentage of R&D and capital expenditure (capex) investments in specific technologies to improve the environmental and social impacts of product and processes to total R&D and capex investments made by the entity, respectively:',
            type: 'table',
            tableHeaders: ['Investment', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)', 'Details of improvements in environmental and social impacts'],
            answer: '',
            tableData: [
                ['', '% of turnover', '% of turnover', ''],
                ['R&D', '', '', ''],
                ['Capex', '', '', '']
            ]
        },
        {
            id: 'p2-e2',
            question: 'Details related to sustainable sourcing- Does the entity have procedures in place for sustainable sourcing? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p2-e3',
            question: 'If yes, what percentage of inputs were sourced sustainably?',
            type: 'table',
            tableHeaders: ['Type of Input', 'Unit of Measurement', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Raw materials', '%', '', ''],
                ['Packaging materials', '%', '', ''],
                ['Services', '%', '', '']
            ]
        },
        {
            id: 'p2-e4',
            question: 'Describe the processes in place to safely reclaim your products for reusing, recycling and disposing at the end of life, for (a) Plastics (including packaging) (b) E-waste (c) Hazardous waste and (d) other waste:',
            type: 'table',
            tableHeaders: ['Product Category', 'Whether the entity has processes in place (Yes/No)', 'If Yes, give details of the process'],
            answer: '',
            tableData: [
                ['', '', ''],
                ['', '', ''],
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'p2-e5',
            question: 'Whether Extended Producer Responsibility (EPR) plan has been filed as per the Plastic Waste Management Rules: ☐ Yes ☐ No ☐ N.A. If yes, whether ERP plan is approved by State Pollution Control Board or Pollution Control Committee? ☐ Yes ☐ No. If not, provide steps taken to address the same.',
            type: 'text',
            answer: ''
        }
    ],

    'p2-leadership': [
        {
            id: 'p2-l1',
            question: 'Has the entity conducted Life Cycle Perspective/Assessments (LCA) for any of its products (for manufacturing industry) or for its services (for service industry)? If yes, provide details in the following format:',
            type: 'table',
            tableHeaders: ['Entity', 'NIC Code', 'Name of the service/product', 'Whether LCA conducted (Yes/No)', 'Turnover (in Cr)', '% of total turnover contributed (of the respective entity)', 'Boundary for which the life cycle perspective/ assessment was conducted', 'Whether conducted by Independent External Agency', 'Results communicated in public domain (Yes/ No) If yes, provide the web-link'],
            answer: '',
            tableData: [
                ['', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p2-l2',
            question: 'If there are any significant social or environmental concerns and/or risks arising from production or disposal of your products / services, as identified in the Life Cycle Perspective / Assessments (LCA) or through any other means, briefly describe the same along-with action taken to mitigate the same.',
            type: 'table',
            tableHeaders: ['Name of Product/Service', 'Description of the risk/concern', 'Action Taken'],
            answer: '',
            tableData: [
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'p2-l3',
            question: 'Percentage of recycled or reused input material to total material (by value) used in production (for manufacturing industry) or providing services (for service industry):',
            type: 'table',
            tableHeaders: ['Indicate input material', 'Recycled or re-used input material to total material (%)'],
            answer: '',
            tableData: [
                ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'p2-l4',
            question: 'Of the products and packaging reclaimed at end of life of products, amount (in metric tonnes) reused, recycled, and safely disposed as per the following format:',
            type: 'table',
            tableHeaders: ['In metric tonnes', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Reused', 'Recycled', 'Safely disposed', 'Reused', 'Recycled', 'Safely disposed'],
                ['Plastics (incl. packaging)', '', '', '', '', ''],
                ['E-waste', '', '', '', '', ''],
                ['Hazardous waste', '', '', '', '', ''],
                ['Other waste', '', '', '', '', '']
            ]
        },
        {
            id: 'p2-l5',
            question: 'Reclaimed products and their packaging materials (as percentage of products sold) for each product category:',
            type: 'table',
            tableHeaders: ['Product Category', 'Unit of Measurement', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', '', '', ''],
                ['', '', '', ''],
                ['', '', '', '']
            ]
        }
    ],

    // PRINCIPLE 3: Employee Well-being
    'p3-essential': [
        {
            id: 'p3-e1',
            question: 'Details of measures for well-being of employees:',
            type: 'table',
            tableHeaders: ['Category', 'Total (A)', 'Health Insurance', 'Accident Insurance', 'Maternity Benefits', 'Paternity Benefits', 'Day Care Facilities'],
            answer: '',
            tableData: [
                ['', 'Number (B)', '% (B/A)', 'Number (C)', '% (C/A)', 'Number (D)', '% (D/A)', 'Number (E)', '% (E/A)', 'Number (F)', '% (F/A)'],
                ['Permanent Employees', '', '', '', '', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', '', '', '', '', ''],
                ['Total', '', '', '', '', '', '', '', '', '', ''],
                ['Other than Permanent Employees', '', '', '', '', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', '', '', '', '', ''],
                ['Total', '', '', '', '', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p3-e2',
            question: 'Details of measures for well-being of workers:',
            type: 'table',
            tableHeaders: ['Category', 'Total (A)', 'Health Insurance', 'Accident Insurance', 'Maternity Benefits', 'Paternity Benefits', 'Day Care Facilities'],
            answer: '',
            tableData: [
                ['', 'Number (B)', '% (B/A)', 'Number (C)', '% (C/A)', 'Number (D)', '% (D/A)', 'Number (E)', '% (E/A)', 'Number (F)', '% (F/A)'],
                ['Permanent Workers', '', '', '', '', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', '', '', '', '', ''],
                ['Total', '', '', '', '', '', '', '', '', '', ''],
                ['Other than Permanent Workers', '', '', '', '', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', '', '', '', '', ''],
                ['Total', '', '', '', '', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p3-e3',
            question: 'Spending on measures towards well-being of employees and workers (including permanent and other than permanent) in the following format:',
            type: 'table',
            tableHeaders: ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Cost incurred on well-being measures as a % of total revenue of the company', '', '']
            ]
        },
        {
            id: 'p3-e4',
            question: 'Details of retirement benefits, for Current and Previous Financial Year',
            type: 'table',
            tableHeaders: ['Benefits', 'Applicability (Country)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'No. Of employees covered as a % of total employees in the relevant geographies', 'No. of workers covered as a % of total workers in the relevant geographies', 'Deducted and deposited with the authority', 'No. Of employees covered as a % of total employees in the relevant geographies', 'No. of workers covered as a % of total workers in the relevant geographies', 'Deducted and deposited with the authority'],
                ['', '', '', '', '', '', ''],
                ['', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p3-e5',
            question: 'Accessibility of workplaces: Are the premises/offices of the entity accessible to differently abled employees and workers, as per the requirements of the Rights of Persons with Disabilities Act, 2016? ☐ Yes ☐ No ☐ N.A.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e6',
            question: 'Does the entity have an equal opportunity policy as per the Rights of Persons with Disabilities Act, 2016? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e7',
            question: 'Return to work and Retention rates of permanent employees and workers that took parental leave:',
            type: 'table',
            tableHeaders: ['Category', 'Permanent Employees', 'Permanent Workers'],
            answer: '',
            tableData: [
                ['', 'Return to Work Rate (%)', 'Retention Rate (%)', 'Return to Work Rate (%)', 'Retention Rate (%)'],
                ['Male', '', '', '', ''],
                ['Female', '', '', '', ''],
                ['Total', '', '', '', '']
            ]
        },
        {
            id: 'p3-e8',
            question: 'Is there a mechanism available to receive and redress grievances for employees and workers? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e9',
            question: 'Category',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Filed', 'Pending', 'Resolved', 'Filed', 'Pending', 'Resolved'],
                ['Permanent Workers', '', '', '', '', '', ''],
                ['Other than Permanent Workers', '', '', '', '', '', ''],
                ['Permanent Employees', '', '', '', '', '', ''],
                ['Other than Permanent Employees', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p3-e10',
            question: 'Membership of employees and workers in association(s) or Unions:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Total Employees/ Workers in respective category', 'No. of Employees/ Workers in respective category who are part of association or union', '% of employees/workers in associations/unions', 'Total Employees/ Workers in respective category', 'No. of Employees/ Workers in respective category who are part of association or union', '% of employees/workers in associations/unions'],
                ['Total Permanent Employees', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', ''],
                ['Total Permanent Workers', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p3-e11',
            question: 'Details of training imparted to employees and workers- Health and safety measures:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Total Number (A)', 'No. of employees/ workers covered (B)', '% of total employees/workworn (B/A)', 'Total Number (C)', 'No. of employees/ workers covered (D)', '% of total employees/workers(D/C)'],
                ['Employees', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', ''],
                ['Total', '', '', '', '', '', ''],
                ['Workers', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', ''],
                ['Total', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p3-e12',
            question: 'Details of training imparted to employees and workers- Skill upgradation:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Total Number (A)', 'No. of employees/ workers covered (B)', '% of total employees/workworn (B/A)', 'Total Number (C)', 'No. of employees/ workers covered (D)', '% of total employees/workers(D/C)'],
                ['Employees', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', ''],
                ['Total', '', '', '', '', '', ''],
                ['Workers', '', '', '', '', '', ''],
                ['Male', '', '', '', '', '', ''],
                ['Female', '', '', '', '', '', ''],
                ['Others', '', '', '', '', '', ''],
                ['Total', '', '', '', '', '', '']
            ]
        },

        {
            id: 'p3-e14',
            question: 'Health and safety management system- Whether an occupational health and safety management system has been implemented by the entity?: ☐ Yes ☐ No. If yes, the coverage of such system?',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e15',
            question: 'What are the processes used to identify work-related hazards and assess risks on a routine and non-routine basis by the entity?',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e16',
            question: 'Whether you have processes for workers to report the work-related hazards & to remove themselves from such risks: ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e17',
            question: 'Do the employees/workers have access to non-occupational medical and healthcare services? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e13',
            question: 'Details of safety related incidents, in the following format:',
            type: 'table',
            tableHeaders: ['Safety Incident/Number', 'Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Lost Time Injury Frequency Rate (LTIFR) (per one million-person hours worked)', 'Employees', '', ''],
                ['', 'Workers', '', ''],
                ['Total recordable work-related injuries', 'Employees', '', ''],
                ['', 'Workers', '', ''],
                ['Number of fatalities', 'Employees', '', ''],
                ['', 'Workers', '', ''],
                ['High consequence work-related injury or ill-health (excluding fatalities)', 'Employees', '', ''],
                ['', 'Workers', '', ''],
                ['Number of Permanent Disabilities', 'Employees', '', ''],
                ['', 'Workers', '', '']
            ]
        },
        {
            id: 'p3-e14',
            question: 'Describe the measures taken by the entity to ensure a safe and healthy work place:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e15',
            question: 'Number of Complaints on the following made by employees and workers:',
            type: 'table',
            tableHeaders: ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Filed during the year', 'Pending resolution at the end of year', 'Filed during the year', 'Pending resolution at the end of year'],
                ['Working Conditions', '', '', '', ''],
                ['Health & Safety', '', '', '', '']
            ]
        },
        {
            id: 'p3-e16',
            question: 'Assessments for the year:',
            type: 'table',
            tableHeaders: ['', '% of your plants and offices that were assessed (By entity or statutory authorities or third parties)'],
            answer: '',
            tableData: [
                ['Working Conditions', ''],
                ['Health & Safety', '']
            ]
        },
        {
            id: 'p3-e17',
            question: 'Provide details of any corrective action taken or underway to address safety-related incidents (if any) and on significant risks/concerns arising from assessments of health and safety practices and working conditions.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e18',
            question: 'Describe the measures taken by the entity to ensure a safe and healthy work place:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-e19',
            question: 'Number of Complaints on the following made by employees and workers:',
            type: 'table',
            tableHeaders: ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Filed during the year', 'Pending resolution at the end of year', 'Filed during the year', 'Pending resolution at the end of year'],
                ['Working Conditions', '', '', '', ''],
                ['Health & Safety', '', '', '', '']
            ]
        },
        {
            id: 'p3-e20',
            question: 'Assessments for the year:',
            type: 'table',
            tableHeaders: ['', '% of your plants and offices that were assessed (By entity or statutory authorities or third parties)'],
            answer: '',
            tableData: [
                ['Working Conditions', ''],
                ['Health & Safety', '']
            ]
        },
        {
            id: 'p3-e21',
            question: 'Provide details of any corrective action taken or underway to address safety-related incidents (if any) and on significant risks/concerns arising from assessments of health and safety practices and working conditions.',
            type: 'text',
            answer: ''
        }
    ],

    'p3-leadership': [
        {
            id: 'p3-l1',
            question: 'Does the entity extend any life insurance or any compensatory package in the event of death of (A) Employees (Yes/No), (B) Workers (Yes/No)',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-l2',
            question: 'Provide the measures undertaken by the entity to ensure that statutory dues have been deducted and deposited by the value chain partners.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-l3',
            question: 'Provide the number of employees/workers having suffered high consequence work- related injury/ill-health/ fatalities (as reported in Q11 of Essential Indicators above), who have been rehabilitated and placed in suitable employment or whose family members have been placed in suitable employment.',
            type: 'table',
            tableHeaders: ['', 'Total no. of affected employees/workers', 'No. of employees/workers that are rehabilitated and placed in suitable employment or whose family members have been placed in suitable employment'],
            answer: '',
            tableData: [
                ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
                ['Employees', '', '', '', ''],
                ['Workers', '', '', '', '']
            ]
        },
        {
            id: 'p3-l4',
            question: 'Does the entity provide transition assistance programmes to facilitate continued employability and the management of career endings resulting from retirement or termination of employment? (Yes/No)',
            type: 'text',
            answer: ''
        },
        {
            id: 'p3-l5',
            question: 'Details on assessment of value chain partners:',
            type: 'table',
            tableHeaders: ['', '% of value chain partners (by value of business done with them) that were assessed'],
            answer: '',
            tableData: [
                ['Health and Safety practices', ''],
                ['Working Conditions', '']
            ]
        },
        {
            id: 'p3-l6',
            question: 'Provide details of any corrective actions taken or underway to address significant risks/concerns arising from assessments of health and safety practices and working conditions of value chain partners.',
            type: 'text',
            answer: ''
        }
    ],

    // PRINCIPLE 4: Stakeholder Engagement
    'p4-essential': [
        {
            id: 'p4-e1',
            question: 'Describe the processes for identifying key stakeholder groups of the entity:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p4-e2',
            question: 'List stakeholder groups identified as key for your entity and the frequency of engagement with each stakeholder group:',
            type: 'table',
            tableHeaders: ['S. No', 'Stakeholder Group', 'Whether identified as Vulnerable & Marginalized Group', 'Channels of communication', 'Frequency', 'Purpose and scope of engagement including key topics and concerns raised'],
            answer: '',
            tableData: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ]
        }
    ],

    'p4-leadership': [
        {
            id: 'p4-l1',
            question: 'Provide the processes for consultation between stakeholders and the Board on economic, environmental, and social topics or if consultation is delegated, how is feedback from such consultations provided to the Board:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p4-l2',
            question: 'Whether stakeholder consultation is used to support the identification and management of environmental, and social topics: ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p4-l3',
            question: 'Provide details of instances of engagement with, and actions taken to, address the concerns of vulnerable/marginalized stakeholder groups:',
            type: 'text',
            answer: ''
        }
    ],

    // PRINCIPLE 5: Human Rights
    'p5-essential': [
        {
            id: 'p5-e1',
            question: 'Employees and workers who have been provided training on human rights issues and policy(ies) of the entity, in the following format:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'No. of employees/workers covered', '% of total employees/workers', 'No. of employees/workers covered', '% of total employees/workers'],
                ['Employees', '', '', '', ''],
                ['Permanent', '', '', '', ''],
                ['Other than permanent', '', '', '', ''],
                ['Total Employees', '', '', '', ''],
                ['Workers', '', '', '', ''],
                ['Permanent', '', '', '', ''],
                ['Other than permanent', '', '', '', ''],
                ['Total Workers', '', '', '', '']
            ]
        },
        {
            id: 'p5-e2',
            question: 'Details of minimum wages paid to employees and workers:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Total (A)', 'Equal to or more than Minimum Wage', 'Total (A)', 'Equal to or more than Minimum Wage'],
                ['', 'No. (B)', '% (B/A)', 'No. (B)', '% (B/A)'],
                ['Employees', '', '', '', ''],
                ['Permanent', '', '', '', ''],
                ['Male', '', '', '', ''],
                ['Female', '', '', '', ''],
                ['Others', '', '', '', ''],
                ['Other than Permanent', '', '', '', ''],
                ['Male', '', '', '', ''],
                ['Female', '', '', '', ''],
                ['Others', '', '', '', ''],
                ['Workers', '', '', '', ''],
                ['Permanent', '', '', '', ''],
                ['Male', '', '', '', ''],
                ['Female', '', '', '', ''],
                ['Others', '', '', '', ''],
                ['Other than Permanent', '', '', '', ''],
                ['Male', '', '', '', ''],
                ['Female', '', '', '', ''],
                ['Others', '', '', '', '']
            ]
        },
        {
            id: 'p5-e3',
            question: 'Details of remuneration/salary/wages- Median remuneration / wages:',
            type: 'table',
            tableHeaders: ['Category', 'Male', 'Female'],
            answer: '',
            tableData: [
                ['', 'Number', 'Median remuneration/salary/wages', 'Number', 'Median remuneration/salary/wages'],
                ['Board of Directors (BoD)', '', '', '', ''],
                ['Key Managerial Personnel (KMP)', '', '', '', ''],
                ['Employees (other than BoD and KMP listed above)', '', '', '', ''],
                ['Workers', '', '', '', '']
            ]
        },
        {
            id: 'p5-e4',
            question: 'Median remuneration / wages - Remuneration of Board of Directors',
            type: 'table',
            tableHeaders: ['S. No', 'Board of Directors (Male)', 'Amount (in Rs.)'],
            answer: '',
            tableData: [
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'p5-e5',
            question: 'Median remuneration / wages - Remuneration of Key Managerial Personnel',
            type: 'table',
            tableHeaders: ['S. No', 'Key Managerial Personnel (Male)', 'Amount (in Rs.)'],
            answer: '',
            tableData: [
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'p5-e6',
            question: 'Gross wages paid to females as % of total wages paid by the entity, in the following format:',
            type: 'table',
            tableHeaders: ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Gross wages paid to females as % of total wages', '', '']
            ]
        },
        {
            id: 'p5-e7',
            question: 'Do you have a focal point (Individual/Committee) responsible for addressing human rights impacts or issues caused or contributed to by the business? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p5-e8',
            question: 'Describe the internal mechanisms in place to redress grievances related to human rights issues:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p5-e9',
            question: 'Number of Complaints on the following made by employees and workers:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Filed during the year', 'Pending Resolution at the end of year', 'Filed during the year', 'Pending Resolution at the end of year'],
                ['Sexual Harassment', '', '', '', ''],
                ['Discrimination at workplace', '', '', '', ''],
                ['Child Labour', '', '', '', ''],
                ['Forced Labour/Involuntary Labour', '', '', '', ''],
                ['Wages', '', '', '', ''],
                ['Other human rights related issues', '', '', '', '']
            ]
        },
        {
            id: 'p5-e10',
            question: 'Complaints filed under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, in the following format:',
            type: 'table',
            tableHeaders: ['', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Total Complaints reported under Sexual Harassment on of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH) (No. of POSH complaints filed by female employees/workers)', '', ''],
                ['Complaints on POSH as a % of female employees/workers', '', ''],
                ['Complaints on POSH upheld (No. of complaints by women upheld)', '', '']
            ]
        },
        {
            id: 'p5-e11',
            question: 'Mechanisms to prevent adverse consequences to the complainant in discrimination and harassment cases:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p5-e12',
            question: 'Do human rights requirements form part of your business agreements and contracts? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p5-e13',
            question: 'Assessments for the year:',
            type: 'table',
            tableHeaders: ['Human Rights issues (Assessment Category)', '% of your plants and offices that were assessed (by entity or statutory authorities or third parties)'],
            answer: '',
            tableData: [
                ['Child labour', ''],
                ['Forced/involuntary labour', ''],
                ['Sexual harassment', ''],
                ['Discrimination at workplace', ''],
                ['Wages', ''],
                ['Others – please specify', '']
            ]
        },
        {
            id: 'p5-e14',
            question: 'Provide details of any corrective actions taken or underway to address significant risks/concerns arising from the assessments at Question 10 above.',
            type: 'text',
            answer: ''
        }
    ],

    'p5-leadership': [
        {
            id: 'p5-l1',
            question: 'Details of a business process being modified/introduced as a result of addressing human rights grievances/complaints:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p5-l2',
            question: 'Details of the scope and coverage of any Human rights due-diligence conducted:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p5-l3',
            question: 'Is the premise/office of the entity accessible to differently abled visitors, as per the requirements of the Rights of Persons with Disabilities Act, 2016? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p5-l4',
            question: 'Details on assessment of value chain partners:',
            type: 'table',
            tableHeaders: ['Human Rights issues (Assessment Category)', '% of value chain partners (by value of business done with such partners) that were assessed'],
            answer: '',
            tableData: [
                ['Child labour', ''],
                ['Forced/involuntary labour', ''],
                ['Sexual harassment', ''],
                ['Discrimination at workplace', ''],
                ['Wages', ''],
                ['Others – please specify', '']
            ]
        },
        {
            id: 'p5-l5',
            question: 'Provide details of any corrective actions taken or underway to address significant risks/concerns arising from the assessments at Question 4 above.',
            type: 'text',
            answer: ''
        }
    ],

    // PRINCIPLE 6: Environment
    'p6-essential': [
        {
            id: 'p6-e1',
            question: 'Details of total energy consumption (in Joules or multiples) and energy intensity, in the following format:',
            type: 'table',
            tableHeaders: ['Parameter', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['From renewable sources', '', '', ''],
                ['Total electricity consumption (A)', '', '', ''],
                ['Total fuel consumption (B)', '', '', ''],
                ['Energy consumption through other sources (C)', '', '', ''],
                ['Total energy consumption (A+B+C)', '', '', ''],
                ['From non-renewable sources', '', '', ''],
                ['Total electricity consumption (D)', '', '', ''],
                ['Total fuel consumption (E)', '', '', ''],
                ['Energy consumption through other sources (F)', '', '', ''],
                ['Total energy consumed from non-renewable sources (D+E+F)', '', '', ''],
                ['Total energy consumed (A+B+C+D+E+F)', '', '', ''],
                ['% of energy consumed from renewable sources', '', '', ''],
                ['Energy intensity per rupee of turnover (Total Energy consumed/Revenue from operations)', '', '', ''],
                ['Energy intensity per Million USD of turnover adjusted for Purchasing Power Parity (PPP) (Total energy consumed/Revenue from operations adjusted for PPP)', '', '', ''],
                ['Energy intensity in terms of physical output', '', '', '']
            ]
        },
        {
            id: 'p6-e2',
            question: 'Does the entity have any sites/facilities identified as designated consumers (DCs) under the Performance, Achieve and Trade (PAT) Scheme of the Government of India? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-e3',
            question: 'Provide details of the following disclosures related to water, in the following format:',
            type: 'table',
            tableHeaders: ['Parameter', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Water Withdrawal by Source', '', '', ''],
                ['Surface water (A)', '', '', ''],
                ['Ground water (B)', '', '', ''],
                ['Third party water (C)', '', '', ''],
                ['Sea-water/desalinated water (D)', '', '', ''],
                ['Others (specify) (E)', '', '', ''],
                ['Total volume of water withdrawal (A+B+C+D+E)', '', '', ''],
                ['Total volume of water consumption', '', '', ''],
                ['Water intensity per rupee of turnover (Total water consumption/Revenue from operations)', '', '', ''],
                ['Water intensity per USD of turnover adjusted for Purchasing Power Parity (PPP) (Total water consumption/Revenue from operations adjusted for PPP)', '', '', ''],
                ['Water intensity in terms of physical output', '', '', '']
            ]
        },
        {
            id: 'p6-e4',
            question: 'Provide the following details related to water discharged:',
            type: 'table',
            tableHeaders: ['Parameter', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Water discharge by destination and level of treatment (in Million Litres)', '', ''],
                ['(i) To Surface water', '', ''],
                ['No treatment', '', ''],
                ['With treatment – Secondary level', '', ''],
                ['(ii) To Groundwater', '', ''],
                ['No treatment', '', ''],
                ['With treatment – Secondary level', '', ''],
                ['(iii) To Seawater', '', ''],
                ['No treatment', '', ''],
                ['With treatment – Secondary level', '', ''],
                ['(iv) Sent to third-parties', '', ''],
                ['No treatment', '', ''],
                ['With treatment – Secondary level', '', ''],
                ['(v) Others', '', ''],
                ['No treatment', '', ''],
                ['With treatment – Secondary level', '', ''],
                ['Total water discharged (in Million Litres)', '', ''],
                ['Total water discharged excluding seawater(in Million Litres)', '', '']
            ]
        },
        {
            id: 'p6-e5',
            question: 'Has the entity implemented a zero liquid discharge system? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-e6',
            question: 'Please provide details of air emissions (other than GHG emissions) by the entity, in the following format:',
            type: 'table',
            tableHeaders: ['Parameter', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['NOx', '', '', ''],
                ['SOx', '', '', ''],
                ['Particulate matter (PM)', '', '', ''],
                ['Persistent organic pollutants (POP)', '', '', ''],
                ['Volatile organic compounds (VOC)', '', '', ''],
                ['Hazardous air pollutants (HAP)', '', '', ''],
                ['Others – please specify', '', '', '']
            ]
        },
        {
            id: 'p6-e7',
            question: 'Provide details of greenhouse gas emissions (Scope 1 and Scope 2 emissions) and its intensity, in the following format:',
            type: 'table',
            tableHeaders: ['Parameter', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Total Scope 1 emissions', 'Metric tonnes of CO2 equivalent', '', ''],
                ['Total Scope 2 emissions', 'Metric tonnes of CO2 equivalent', '', ''],
                ['Total Scope 1 and Scope 2 emissions', 'Metric tonnes of CO2 equivalent', '', ''],
                ['Total Scope 1 and Scope 2 emission intensity per rupee of turnover', '', '', ''],
                ['Total Scope 1 and Scope 2 emission intensity per Million USD of turnover adjusted for Purchasing Power Parity (PPP)', '', '', ''],
                ['Total Scope 1 and Scope 2 emission intensity in terms of physical output', '', '', '']
            ]
        },
        {
            id: 'p6-e8',
            question: 'Does the entity have any project related to reducing Green House Gas emission? ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-e9',
            question: 'Provide details related to waste management by the entity, in the following format:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Total Waste generated (in metric tonnes)', '', ''],
                ['Plastic waste (A)', '', ''],
                ['E-waste (B)', '', ''],
                ['Bio-medical waste (C)', '', ''],
                ['Construction and demolition waste (D)', '', ''],
                ['Battery waste (E)', '', ''],
                ['Radioactive waste (F)', '', ''],
                ['Other Hazardous waste. Please specify, if any (G)', '', ''],
                ['Other Non-hazardous waste (H)', '', ''],
                ['Total (A + B + C + D + E + F + G + H)', '', ''],
                ['Waste intensity per rupee of turnover (Metric Tonnes/Rs) (Total waste generated/Revenue from operations)', '', ''],
                ['Waste intensity per USD turnover adjusted for Purchasing Power Parity (PPP) (Metric tonnes/USD) (Total waste generated/Revenue from operations adjusted for PPP)', '', ''],
                ['Waste intensity in terms of physical output', '', '']
            ]
        },
        {
            id: 'p6-e10',
            question: 'For each category of waste generated, total waste recovered through recycling, re-using or other recovery operations:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Recycled', '', ''],
                ['Re-used', '', ''],
                ['Other recovery operations', '', ''],
                ['Total', '', '']
            ]
        },
        {
            id: 'p6-e11',
            question: 'For each category of waste generated, total waste disposed by nature of disposal method:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Incineration', '', ''],
                ['Landfilling', '', ''],
                ['Other disposal operations', '', ''],
                ['Total', '', '']
            ]
        },
        {
            id: 'p6-e12',
            question: 'Briefly describe the waste management practices adopted in your establishments. Describe the strategy adopted by your company to reduce usage of hazardous and toxic chemicals in your products and processes and the practices adopted to manage such wastes:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-e13',
            question: 'If the entity has operations/offices in/around ecologically sensitive areas (such as national parks, wildlife sanctuaries, biosphere reserves, wetlands, biodiversity hotspots, forests, coastal regulation zones etc.) where environmental approvals/clearances are required, please specify details:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Location', 'Type of operations', 'Whether the conditions of environmental approval/clearance are being complied with? (Yes/No)', 'If no, the reasons thereof and corrective action taken, if any'],
            answer: '',
            tableData: [
                ['1', '', '', '', ''],
                ['2', '', '', '', '']
            ]
        },
        {
            id: 'p6-e14',
            question: 'Details of environmental impact assessments of projects undertaken by the entity based on applicable laws, in the current financial year:',
            type: 'table',
            tableHeaders: ['Name and brief details of project', 'EIA Notification Number', 'Date', 'Whether conducted by independent external agency (Yes/No)', 'Results communicated in public domain (Yes/No)', 'Relevant Web link'],
            answer: '',
            tableData: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ]
        },
        {
            id: 'p6-e15',
            question: 'Is the entity compliant with the applicable environmental law/regulations/guidelines in India, such as the Water (Prevention and Control of Pollution) Act, Air (Prevention and Control of Pollution) Act, Environment protection act and rules thereunder (Y/N)? ☐ Yes ☐ No. If not, provide details of all such non-compliances:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Specify the law/regulation/guidelines', 'Provide details of the non-compliance', 'Any fines/penalties/action taken', 'Corrective action taken'],
            answer: '',
            tableData: [
                ['1', '', '', '', ''],
                ['2', '', '', '', '']
            ]
        }
    ],

    'p6-leadership': [
        {
            id: 'p6-l1',
            question: 'Provide break-up of the total energy consumed from renewable and non-renewable sources- From Renewable Sources:',
            type: 'table',
            tableHeaders: ['Parameter', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Electricity Consumption', '', '', ''],
                ['- Solar power', 'GJ', '', ''],
                ['- Wind power', 'GJ', '', ''],
                ['- Hydro power', 'GJ', '', ''],
                ['- Biomass', 'GJ', '', ''],
                ['- Other renewable electricity (specify)', 'GJ', '', ''],
                ['Total Electricity Consumption (A)', 'GJ', '', ''],
                ['Fuel Consumption', '', '', ''],
                ['- Biomass/Bio-fuels', 'GJ', '', ''],
                ['- Biogas', 'GJ', '', ''],
                ['- Other renewable fuels (specify)', 'GJ', '', ''],
                ['Total Fuel Consumption (B)', 'GJ', '', ''],
                ['Energy Consumption through Other Sources', '', '', ''],
                ['- Renewable energy certificates (RECs)', 'GJ', '', ''],
                ['- Other sources (specify)', 'GJ', '', ''],
                ['Total Energy Consumption from Other Sources (C)', 'GJ', '', ''],
                ['Total Energy Consumption from Renewable Sources (A+B+C)', 'GJ', '', '']
            ]
        },
        {
            id: 'p6-l2',
            question: 'Provide break-up of the total energy consumed from renewable and non-renewable sources- From Non-Renewable Sources:',
            type: 'table',
            tableHeaders: ['Parameter', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Electricity Consumption', '', '', ''],
                ['- Grid electricity (coal-based)', 'GJ', '', ''],
                ['- Grid electricity (gas-based)', 'GJ', '', ''],
                ['- Other non-renewable electricity (specify)', 'GJ', '', ''],
                ['Total Electricity Consumption (D)', 'GJ', '', ''],
                ['Fuel Consumption', '', '', ''],
                ['- Coal', 'GJ', '', ''],
                ['- Natural gas', 'GJ', '', ''],
                ['- Diesel', 'GJ', '', ''],
                ['- Furnace oil', 'GJ', '', ''],
                ['- Petrol/Gasoline', 'GJ', '', ''],
                ['- LPG', 'GJ', '', ''],
                ['- Other petroleum products (specify)', 'GJ', '', ''],
                ['Total Fuel Consumption (E)', 'GJ', '', ''],
                ['Energy Consumption through Other Sources', '', '', ''],
                ['- Other non-renewable sources (specify)', 'GJ', '', ''],
                ['Total Energy Consumption from Other Sources (F)', 'GJ', '', ''],
                ['Total Energy Consumption from Non-Renewable Sources (D+E+F)', 'GJ', '', '']
            ]
        },
        {
            id: 'p6-l3',
            question: 'If Independent assessment has been carried out on the accuracy or completeness of the data or No independent assessment has been carried out. If independent assessment carried out, name of assurance provider.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-l4',
            question: 'Water withdrawal, consumption and discharge in areas of water stress (in million litres):i) Name of the area: ii) Nature of operations: iii) Water withdrawal, consumption and discharge in the following format:',
            type: 'table',
            tableHeaders: ['Parameter on areas of water stress', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Water withdrawal by source (in Million Litres)', '', ''],
                ['(i) Surface water', '', ''],
                ['(ii) Groundwater', '', ''],
                ['(iii) Third party water', '', ''],
                ['(iv) Seawater/desalinated water', '', ''],
                ['(v) Others', '', ''],
                ['Total volume of water withdrawal (in Million Litres)', '', ''],
                ['Total volume of water consumption (in Million Litres)', '', ''],
                ['Water intensity per rupee of turnover (Water consumed (Kilo Liltres)/turnover (Rs))', '', ''],
                ['Water discharge by destination and level of treatment (in Million Litres)', '', ''],
                ['(i) Into Surface water', '', ''],
                ['- No treatment', '', ''],
                ['- With treatment – Secondary Level', '', ''],
                ['(ii) Into Groundwater', '', ''],
                ['- No treatment', '', ''],
                ['- With treatment – Secondary Level', '', ''],
                ['(iii) Into Seawater', '', ''],
                ['- No treatment', '', ''],
                ['- With treatment – Secondary Level', '', ''],
                ['(iv) Sent to third-parties', '', ''],
                ['- No treatment', '', ''],
                ['- With treatment – Secondary Level', '', ''],
                ['(v) Others', '', ''],
                ['- No treatment', '', ''],
                ['- With treatment – Secondary Level', '', ''],
                ['Total water discharged (in Million Litres)', '', '']
            ]
        },
        {
            id: 'p6-l5',
            question: 'Please provide details of total Scope 3 emissions (As per GHG Protocol) & its intensity, in the following format:',
            type: 'table',
            tableHeaders: ['Upstream Categories', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)', 'Data Source/Methodology'],
            answer: '',
            tableData: [
                ['1. Purchased goods and services', 'tCO₂e', '', '', ''],
                ['2. Capital goods', 'tCO₂e', '', '', ''],
                ['3. Fuel and energy-related activities', 'tCO₂e', '', '', ''],
                ['4. Upstream transportation and distribution', 'tCO₂e', '', '', ''],
                ['5. Waste generated in operations', 'tCO₂e', '', '', ''],
                ['6. Business travel', 'tCO₂e', '', '', ''],
                ['7. Employee commuting', 'tCO₂e', '', '', ''],
                ['8. Upstream leased assets', 'tCO₂e', '', '', ''],
                ['Total Upstream Emissions', 'tCO₂e', '', '', ''],
                ['Downstream Categories', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)', 'Data Source/Methodology'],
                ['9. Downstream transportation and distribution', 'tCO₂e', '', '', ''],
                ['10. Processing of sold products', 'tCO₂e', '', '', ''],
                ['11. Use of sold products', 'tCO₂e', '', '', ''],
                ['12. End-of-life treatment of sold products', 'tCO₂e', '', '', ''],
                ['13. Downstream leased assets', 'tCO₂e', '', '', ''],
                ['14. Franchises', 'tCO₂e', '', '', ''],
                ['15. Investments', 'tCO₂e', '', '', ''],
                ['Total Downstream Emissions', 'tCO₂e', '', '', '']
            ]
        },
        {
            id: 'p6-l6',
            question: 'Summary: • Total Scope 3 Emissions: _____ tCO₂e • Scope 3 Emission Intensity per Rupee of Turnover: _____ tCO₂e/₹ Lakhs • Percentage of Scope 3 emissions to total emissions: ____%',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-l7',
            question: 'Break-up by Greenhouse Gases (if available):',
            type: 'table',
            tableHeaders: ['GHG Type', 'Unit', 'FY _____', 'FY _____'],
            answer: '',
            tableData: [
                ['Carbon dioxide (CO₂)', 'tCO₂e', '', ''],
                ['Methane (CH₄)', 'tCO₂e', '', ''],
                ['Nitrous oxide (N₂O)', 'tCO₂e', '', ''],
                ['Hydrofluorocarbons (HFCs)', 'tCO₂e', '', ''],
                ['Perfluorocarbons (PFCs)', 'tCO₂e', '', ''],
                ['Sulphur hexafluoride (SF₆)', 'tCO₂e', '', ''],
                ['Nitrogen trifluoride (NF₃)', 'tCO₂e', '', '']
            ]
        },
        {
            id: 'p6-l8',
            question: 'If Independent assessment has been carried out on the accuracy or completeness of the data or No independent assessment has been carried out. If independent assessment carried out, name of assurance provider.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-l9',
            question: 'With respect to the ecologically sensitive areas reported at Question 11 of Essential Indicators above, provide details of significant direct & indirect impact of the entity on biodiversity in such areas along-with prevention and remediation activities.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-l10',
            question: 'If the entity has undertaken any specific initiatives or used innovative technology or solutions to improve resource efficiency, or reduce impact due to emissions/effluent discharge/waste generated, please provide details of the same as well as outcome of such initiatives, as per the following format:',
            type: 'table',
            tableHeaders: ['Initiative Undertaken', 'Details of The Initiative Undertaken', 'Outcome of the initiative'],
            answer: '',
            tableData: [
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'p6-l11',
            question: 'Does the entity have a business continuity and disaster management plan? Give details in 100 words/ web link.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-l12',
            question: 'Disclose any significant adverse impact to the environment, arising from the value chain of the entity. What mitigation or adaptation measures have been taken by the entity in this regard.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p6-l13',
            question: 'Percentage of value chain partners (by value of business done with such partners) that were assessed for environmental impacts.',
            type: 'table',
            tableHeaders: ['% of value chain partners assessed (by value of business)', 'Environmental Impact'],
            answer: '',
            tableData: [
                ['', '']
            ]
        }
    ],

    // PRINCIPLE 7: Public Policy Advocacy
    'p7-essential': [
        {
            id: 'p7-e1',
            question: 'Number of affiliations with trade and industry chambers/ associations.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p7-e2',
            question: 'List the top 10 trade and industry chambers/associations (determined based on the total members of such body) the entity is a member of/affiliated to.',
            type: 'table',
            tableHeaders: ['S. No.', 'Name of the trade and industry chambers/associations', 'Reach of trade and industry chambers/associations (State/National/International)'],
            answer: '',
            tableData: [
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'p7-e3',
            question: 'Provide details of corrective action taken or underway on any issues related to anti- competitive conduct by the entity, based on adverse orders from regulatory authorities.',
            type: 'text',
            answer: ''
        }
    ],

    'p7-leadership': [
        {
            id: 'p7-l1',
            question: 'Details of public policy positions advocated by the entity:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Public Policy Advocated', 'Name of Association', 'Method Resorted for such advocacy', 'Whether info available in public domain (Yes/No)', 'Frequency of Review by Board', 'Web Link, if applicable'],
            answer: '',
            tableData: [
                ['1', '', '', '', '', '', ''],
                ['2', '', '', '', '', '', '']
            ]
        }
    ],

    // PRINCIPLE 8: Inclusive Growth
    'p8-essential': [
        {
            id: 'p8-e1',
            question: 'Details of Social Impact Assessments (SIA) of projects undertaken by the entity based on applicable laws, in the current financial year:',
            type: 'table',
            tableHeaders: ['Name and brief details of project', 'SIA Notification No.', 'Date of notification', 'Whether conducted by independent external agency (Yes/No)', 'Results communicated in public domain (Yes/No)', 'Relevant Web link'],
            answer: '',
            tableData: [
                ['', '', '', '', '', ''],
                ['', '', '', '', '', '']
            ]
        },
        {
            id: 'p8-e2',
            question: 'Provide information on project(s) for which ongoing Rehabilitation and Resettlement (R&R) is being undertaken by your entity, in the following format:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Name of Project for which R&R is ongoing', 'State', 'District', 'No. of Project Affected Families (PAFs)', '% of PAFs covered by R&R', 'Amounts paid to PAFs in the FY (In INR)', 'If not complete, what are the reasons'],
            answer: '',
            tableData: [
                ['1', '', '', '', '', '', ''],
                ['2', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p8-e3',
            question: 'Describe the mechanisms to receive and redress grievances of the local community:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p8-e4',
            question: 'Percentage of input material (inputs to total inputs by value) sourced from suppliers:',
            type: 'table',
            tableHeaders: ['Category', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Directly sourced from MSMEs/small producers', '%', '', ''],
                ['Sourced directly from within the district and neighbouring districts (Directly from within India)', '%', '', '']
            ]
        },
        {
            id: 'p8-e5',
            question: 'Job creation in smaller towns – Disclose wages paid to persons employed (including employees or workers employed on a permanent or non-permanent / on contract basis) in the following locations, as % of total wage cost:',
            type: 'table',
            tableHeaders: ['Location', 'Unit of Measurement (UoM)', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['Rural', '%', '', ''],
                ['Semi-urban', '%', '', ''],
                ['Urban', '%', '', ''],
                ['Metropolitan', '%', '', '']
            ]
        }
    ],

    'p8-leadership': [
        {
            id: 'p8-l1',
            question: 'Provide details of actions taken to mitigate any negative social impacts identified in the Social Impact Assessments (Reference: Question 1 of Essential Indicators above):',
            type: 'table',
            tableHeaders: ['Details of negative social impact identified', 'Corrective action taken'],
            answer: '',
            tableData: [
                ['', '']
            ]
        },
        {
            id: 'p8-l2',
            question: 'Provide the following information on CSR projects undertaken by your entity in designated aspirational districts as identified by government bodies:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'State', 'Aspirational District', 'Name of Project', 'Amount Allocated (₹)', 'Amount Spent (₹)', 'Amount spent in the district (₹)'],
            answer: '',
            tableData: [
                ['1', '', '', '', '', '', ''],
                ['2', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p8-l3',
            question: '(a) Do you have a preferential procurement policy where you give preference to purchase from suppliers comprising marginalised/vulnerable groups? (Yes/No): ☐ Yes ☐ No (b) From which marginalised/vulnerable groups do you procure? (c) What percentage of total procurement (by value) does it constitute?',
            type: 'text',
            answer: ''
        },
        {
            id: 'p8-l4',
            question: 'Details of the benefits derived and shared from the intellectual properties owned or acquired by your entity (in the current financial year), based on traditional knowledge:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'IP based on Traditional Knowledge', 'Owned/Acquired (O/A)', 'Benefit shared (Yes/No)', 'Basis of calculating benefit share'],
            answer: '',
            tableData: [
                ['1', '', '', '', '']
            ]
        },
        {
            id: 'p8-l5',
            question: 'Details of corrective actions taken or underway, based on any adverse order in intellectual property related disputes wherein usage of traditional knowledge is involved:',
            type: 'table',
            tableHeaders: ['Name of the Authority', 'Brief of the Case', 'Corrective Action Taken'],
            answer: '',
            tableData: [
                ['', '', ''],
                ['', '', '']
            ]
        },
        {
            id: 'p8-l6',
            question: 'Details of beneficiaries of CSR Projects:',
            type: 'table',
            tableHeaders: ['Sr. No.', 'Corporate Social Responsibility (CSR) Project', 'No. of people benefitted from CSR Projects', '% of beneficiaries from vulnerable and marginalized groups'],
            answer: '',
            tableData: [
                ['1', '', '', ''],
                ['2', '', '', '']
            ]
        }
    ],

    // PRINCIPLE 9: Customer Value
    'p9-essential': [
        {
            id: 'p9-e1',
            question: 'Describe the mechanisms in place to receive and respond to consumer complaints and feedback:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p9-e2',
            question: 'Turnover of products and/services as a percentage of turnover from all products and services that carry information about:',
            type: 'table',
            tableHeaders: ['Category', 'As a percentage to total turnover (%)'],
            answer: '',
            tableData: [
                ['Environmental and social parameters relevant to the product', ''],
                ['Safe and responsible usage', ''],
                ['Recycling and/or safe disposal', '']
            ]
        },
        {
            id: 'p9-e3',
            question: 'Number of consumer complaints in respect of the following:',
            type: 'table',
            tableHeaders: ['Category', 'FY______ (Current Financial year)', 'FY______ (Previous Financial year)'],
            answer: '',
            tableData: [
                ['', 'Received during Remarks the year', 'Pending at the end of the year', 'Remarks', 'Received during Remarks the year', 'Pending at the end of the year', 'Remarks'],
                ['Data privacy', '', '', '', '', '', ''],
                ['Advertising', '', '', '', '', '', ''],
                ['Cyber-security', '', '', '', '', '', ''],
                ['Delivery of essential services', '', '', '', '', '', ''],
                ['Restrictive Trade Practices', '', '', '', '', '', ''],
                ['Unfair Trade Practices', '', '', '', '', '', ''],
                ['Other', '', '', '', '', '', '']
            ]
        },
        {
            id: 'p9-e4',
            question: 'Details of instances of product recalls on account of safety issues:',
            type: 'table',
            tableHeaders: ['Category', 'Number', 'Reasons for recall'],
            answer: '',
            tableData: [
                ['Voluntary recalls', '', ''],
                ['Forced recalls', '', '']
            ]
        },
        {
            id: 'p9-e5',
            question: 'Does the entity have a framework/policy on cyber security and risks related to data privacy? ☐ Yes ☐ No. If available, provide a web-link.',
            type: 'text',
            answer: ''
        },
        {
            id: 'p9-e6',
            question: 'Provide details of any corrective actions taken or underway on issues relating to advertising, and delivery of essential services; cyber security and data privacy of customers; re-occurrence of instances of product recalls; penalty/action taken by regulatory authorities on safety of products/services:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p9-e7',
            question: 'Provide the following information relating to data breaches:',
            type: 'table',
            tableHeaders: ['FY______ (Current Financial year)'],
            answer: '',
            tableData: [
                ['Number of instances of data breaches', ''],
                ['Percentage of data breaches involving personally identifiable information of customers', ''],
                ['No. of data breaches involving personally identifiable information of customers', ''],
                ['Impact, if any, of the data breaches', '']
            ]
        }
    ],

    'p9-leadership': [
        {
            id: 'p9-l1',
            question: 'Channels/platforms where information on products and services of the entity can be accessed (provide web link, if available).:',
            type: 'table',
            tableHeaders: ['Channel/Platform', 'Details', 'Web-link (if available)'],
            answer: '',
            tableData: [
                ['Company Website', '', ''],
                ['Mobile Apps', '', ''],
                ['Helpdesks', '', ''],
                ['Call Centers', '', ''],
                ['Other', '', '']
            ]
        },
        {
            id: 'p9-l2',
            question: 'Steps taken to inform and educate consumers about safe and responsible usage of products and/or services:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p9-l3',
            question: 'Mechanisms in place to inform consumers of any risk of disruption/discontinuation of essential services:',
            type: 'text',
            answer: ''
        },
        {
            id: 'p9-l4',
            question: 'a. Does the entity display product information on the product over and above what is mandated as per local laws? (Yes/No/Not Applicable) If yes, provide details in brief. ☐ Yes ☐ No ☐ Not Applicable b. Did your entity carry out any survey with regard to consumer satisfaction relating to the major products/services of the entity, significant locations of operation of the entity or the entity as a whole? (Yes/No) ☐ Yes ☐ No',
            type: 'text',
            answer: ''
        },
        {
            id: 'p9-l5',
            question: 'Details of surveys/studies conducted to measure customer satisfaction:',
            type: 'table',
            tableHeaders: ['Survey/Study', 'Sample Size', 'Methodology', 'Key Findings'],
            answer: '',
            tableData: [
                ['', '', '', '']
            ]
        }
    ]
};

// DOM Elements
let currentSection = null;
let currentSubsection = null;
let currentPrincipleSubsection = null;

// Generate BRSR Sections HTML
function generateBRSRSectionsHTML() {
    const container = document.getElementById('brsr-sections-container');
    let html = '';

    Object.entries(brsrData).forEach(([sectionId, sectionData]) => {
        html += `
            <div class="section" data-section="${sectionId}">
                <div class="section-header" data-toggle="${sectionId}">
                    <div class="section-icon">
                        ${getSectionIcon(sectionId)}
                    </div>
                    <span class="section-title">${sectionData.name}</span>
                    <div class="section-toggle">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                </div>
                <div class="sub-sections" id="${sectionId}-subs">
        `;
        
        Object.entries(sectionData.subsections).forEach(([subsectionId, subsectionName]) => {
            html += `
                <div class="sub-section" data-subsection="${subsectionId}">
                    <span class="sub-section-name">${subsectionName}</span>
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    setupSectionEventListeners();
}

// Setup Event Listeners for Sections
function setupSectionEventListeners() {
    // Section header click handlers
    document.querySelectorAll('.section-header').forEach(header => {
        header.addEventListener('click', (e) => {
            const sectionId = header.getAttribute('data-toggle');
            const subsContainer = document.getElementById(sectionId + '-subs');
            const section = header.closest('.section');
            
            if (section.classList.contains('expanded')) {
                section.classList.remove('expanded');
                subsContainer.style.display = 'none';
            } else {
                // Collapse other sections
                document.querySelectorAll('.section').forEach(s => {
                    s.classList.remove('expanded');
                    const subs = s.querySelector('.sub-sections');
                    if (subs) subs.style.display = 'none';
                });
                
                section.classList.add('expanded');
                subsContainer.style.display = 'block';
            }
        });
    });

    // Subsection click handlers
    document.querySelectorAll('.sub-section').forEach(subsection => {
        subsection.addEventListener('click', (e) => {
            const subsectionId = subsection.getAttribute('data-subsection');
            
            // Remove active class from all subsections
            document.querySelectorAll('.sub-section').forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked subsection
            subsection.classList.add('active');
            
            // Load questions for this subsection
            loadSubsectionQuestions(subsectionId);
        });
    });
}

// Load Questions for Subsection
function loadSubsectionQuestions(subsectionId) {
    const container = document.getElementById('brsr-questions-container');
    const questions = brsrQuestionsDB[subsectionId];
    
    if (!questions) {
        // Check if it's a principle section
        if (subsectionId.startsWith('p')) {
            loadPrincipleSubsections(subsectionId);
            return;
        }
        
        container.innerHTML = `
            <div class="no-questions">
                <h3>No questions available</h3>
                <p>Questions for this subsection are coming soon.</p>
            </div>
        `;
        return;
    }

    // Find subsection name
    let subsectionName = '';
    Object.values(brsrData).forEach(section => {
        if (section.subsections[subsectionId]) {
            subsectionName = section.subsections[subsectionId];
        }
    });

    let html = `
        <div class="questions-header">
            <h2>${subsectionName}</h2>
            <p>Please answer the following questions for your BRSR report:</p>
        </div>
        <div class="questions-container">
    `;

    questions.forEach((question, index) => {
        html += `
            <div class="question-item" data-question-id="${question.id}">
                <div class="question-number">${index + 1}</div>
                <div class="question-content">
                    <h4 class="question-text">${question.question}</h4>
                    ${generateQuestionInput(question)}
                    <div class="question-actions">
                        <button class="btn-edit" onclick="editQuestion('${question.id}')">Edit</button>
                        <button class="btn-not-relevant" onclick="markNotRelevant('${question.id}')">Not Relevant</button>
                        <button class="btn-add-question" onclick="addCustomQuestion('${question.id}')">Add Question</button>
                    </div>
                </div>
            </div>
        `;
    });

    html += `
        </div>
        <div class="questions-actions">
            <button class="btn-secondary" onclick="saveProgress()">Save Progress</button>
            <button class="btn-primary" onclick="nextSection()">Next Section</button>
        </div>
    `;

    container.innerHTML = html;
    currentSubsection = subsectionId;
}

// Load Principle Subsections
function loadPrincipleSubsections(principleId) {
    const container = document.getElementById('brsr-questions-container');
    const principleName = brsrData['section-c'].subsections[principleId];
    const subsections = principleSubsections[principleId];
    
    let html = `
        <div class="questions-header">
            <h2>${principleName}</h2>
            <p>Select a subsection to view questions:</p>
        </div>
        <div class="principle-subsections">
            <div class="subsection-dropdown">
                <button class="dropdown-toggle" onclick="toggleSubsectionDropdown('${principleId}')">
                    Select Subsection
                    <svg class="dropdown-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <div class="dropdown-menu" id="dropdown-${principleId}">
                    <div class="dropdown-item" onclick="loadPrincipleQuestions('${principleId}', 'essential')">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Essential Indicators
                    </div>
                    <div class="dropdown-item" onclick="loadPrincipleQuestions('${principleId}', 'leadership')">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Leadership Indicators
                    </div>
                </div>
            </div>
        </div>
        <div class="principle-actions">
            <button class="btn-secondary" onclick="goBackToSectionC()">Back to Section C</button>
        </div>
    `;
    
    container.innerHTML = html;
    currentPrinciple = principleId;
}

// Load Principle Questions
function loadPrincipleQuestions(principleId, subsectionKey) {
    const container = document.getElementById('brsr-questions-container');
    
    const questions = brsrQuestionsDB[`${principleId}-${subsectionKey}`];
    
    if (!questions) {
        container.innerHTML = `
            <div class="questions-header">
                <h2>${principleSubsections[principleId][subsectionKey]} - ${brsrData['section-c'].subsections[principleId]}</h2>
                <p>No questions available for this section.</p>
            </div>
        `;
        return;
    }

    let html = `
        <div class="questions-header">
            <h2>${principleSubsections[principleId][subsectionKey]} - ${brsrData['section-c'].subsections[principleId]}</h2>
            <p>Please answer the following questions for your BRSR report:</p>
        </div>
        <div class="questions-container">
    `;

    questions.forEach((question, index) => {
        html += `
            <div class="question-item" data-question-id="${question.id}">
                <div class="question-number">${index + 1}</div>
                <div class="question-content">
                    <h4 class="question-text">${question.question}</h4>
                    ${generateQuestionInput(question)}
                    <div class="question-actions">
                        <button class="btn-edit" onclick="editQuestion('${question.id}')">Edit</button>
                        <button class="btn-not-relevant" onclick="markNotRelevant('${question.id}')">Not Relevant</button>
                    </div>
                </div>
            </div>
        `;
    });

    html += `
        </div>
        <div class="section-actions">
            <button class="btn-secondary" onclick="goBackToPrinciple('${principleId}')">Back to Principle</button>
            <button class="btn-add-question" onclick="addCustomQuestion('${principleId}-${subsectionKey}')">Add Question</button>
            <button class="btn-primary" onclick="saveProgress()">Save Progress</button>
        </div>
    `;

    container.innerHTML = html;
    currentPrincipleSubsection = subsectionKey;
}

// Generate Question Input based on type
function generateQuestionInput(question) {
    if (question.type === 'text') {
        return `
            <textarea 
                class="question-textarea gri-textarea" 
                placeholder="Enter your response here..."
                data-question-id="${question.id}"
            >${question.answer}</textarea>
        `;
    } else if (question.type === 'table') {
        let tableRows = '';
        
        if (question.tableData && question.tableData.length > 0) {
            // Use the predefined table data from questionnaire
            question.tableData.forEach((rowData, rowIndex) => {
                tableRows += '<tr>';
                rowData.forEach((cellData, cellIndex) => {
                    tableRows += `<td><input type="text" class="table-input-cell gri-input" value="${cellData}" placeholder="Enter data" data-row="${rowIndex}" data-col="${cellIndex}" onchange="updateTableData('${question.id}', ${rowIndex}, ${cellIndex}, this.value)"></td>`;
                });
                tableRows += '</tr>';
            });
        } else {
            // Fallback to single empty row
            tableRows = `<tr>${question.tableHeaders.map((header, index) => `<td><input type="text" class="table-input-cell gri-input" placeholder="Enter data" data-row="0" data-col="${index}" onchange="updateTableData('${question.id}', 0, ${index}, this.value)"></td>`).join('')}</tr>`;
        }
        
        return `
            <div class="table-input">
                <div class="table-container">
                    <table class="question-table gri-style-table">
                        <thead>
                            <tr>
                                ${question.tableHeaders.map(header => `<th>${header}</th>`).join('')}
                            </tr>
                        </thead>
                        <tbody>
                            ${tableRows}
                        </tbody>
                    </table>
                    <div class="table-actions">
                        <button class="btn-add-row gri-btn" onclick="addTableRow('${question.id}')">Add Row</button>
                        <button class="btn-add-column gri-btn" onclick="addTableColumn('${question.id}')">Add Column</button>
                    </div>
                </div>
                <div class="additional-info">
                    <label>Additional Information:</label>
                    <textarea class="additional-textarea gri-textarea" placeholder="Provide any additional information or context..."></textarea>
                </div>
            </div>
        `;
    }
    return '';
}

// Get Section Icon
function getSectionIcon(sectionId) {
    const icons = {
        'section-a': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        'section-b': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        'section-c': '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 11H15M9 15H15M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M16 3.13A4 4 0 0 1 18.87 6A4 4 0 0 1 16 8.87A4 4 0 0 1 13.13 6A4 4 0 0 1 16 3.13Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    };
    return icons[sectionId] || icons['section-a'];
}

// Table editing functions
function updateTableData(questionId, rowIndex, colIndex, value) {
    // Update the data in the questions database
    const questionKey = Object.keys(brsrQuestionsDB).find(key => 
        brsrQuestionsDB[key].some(q => q.id === questionId)
    );
    
    if (questionKey) {
        const question = brsrQuestionsDB[questionKey].find(q => q.id === questionId);
        if (question && question.tableData && question.tableData[rowIndex]) {
            question.tableData[rowIndex][colIndex] = value;
        }
    }
}

function addTableRow(questionId) {
    const questionKey = Object.keys(brsrQuestionsDB).find(key => 
        brsrQuestionsDB[key].some(q => q.id === questionId)
    );
    
    if (questionKey) {
        const question = brsrQuestionsDB[questionKey].find(q => q.id === questionId);
        if (question && question.tableData) {
            const newRow = question.tableHeaders.map(() => '');
            question.tableData.push(newRow);
            
            // Reload the questions to show the new row
            const principleId = questionKey.split('-')[0];
            const subsectionKey = questionKey.split('-')[1];
            loadPrincipleQuestions(principleId, subsectionKey);
        }
    }
}

function addTableColumn(questionId) {
    const questionKey = Object.keys(brsrQuestionsDB).find(key => 
        brsrQuestionsDB[key].some(q => q.id === questionId)
    );
    
    if (questionKey) {
        const question = brsrQuestionsDB[questionKey].find(q => q.id === questionId);
        if (question && question.tableData) {
            question.tableHeaders.push('New Column');
            question.tableData.forEach(row => row.push(''));
            
            // Reload the questions to show the new column
            const principleId = questionKey.split('-')[0];
            const subsectionKey = questionKey.split('-')[1];
            loadPrincipleQuestions(principleId, subsectionKey);
        }
    }
}

function toggleSubsectionDropdown(principleId) {
    const dropdown = document.getElementById(`dropdown-${principleId}`);
    dropdown.classList.toggle('show');
}

function goBackToSectionC() {
    loadSectionC();
}

// Question Action Functions
function editQuestion(questionId) {
    const questionElement = document.querySelector(`[data-question-id="${questionId}"]`);
    const textarea = questionElement.querySelector('.question-textarea');
    if (textarea) {
        textarea.focus();
        textarea.select();
    }
}

function markNotRelevant(questionId) {
    const questionElement = document.querySelector(`[data-question-id="${questionId}"]`);
    questionElement.classList.toggle('not-relevant');
    
    if (questionElement.classList.contains('not-relevant')) {
        questionElement.style.opacity = '0.6';
        questionElement.style.backgroundColor = '#f3f4f6';
    } else {
        questionElement.style.opacity = '1';
        questionElement.style.backgroundColor = 'transparent';
    }
}

function addCustomQuestion(questionId) {
    const questionElement = document.querySelector(`[data-question-id="${questionId}"]`);
    const customQuestionHtml = `
        <div class="custom-question">
            <h5>Custom Question:</h5>
            <input type="text" class="custom-question-input" placeholder="Enter your custom question">
            <textarea class="custom-question-answer" placeholder="Enter your answer"></textarea>
        </div>
    `;
    
    questionElement.querySelector('.question-content').insertAdjacentHTML('beforeend', customQuestionHtml);
}

function addTableRow(button) {
    const table = button.closest('.table-container').querySelector('table');
    const tbody = table.querySelector('tbody');
    const firstRow = tbody.querySelector('tr');
    const newRow = firstRow.cloneNode(true);
    
    // Clear the input values
    newRow.querySelectorAll('input').forEach(input => input.value = '');
    
    tbody.appendChild(newRow);
}

function addTableColumn(button) {
    const table = button.closest('.table-container').querySelector('table');
    const headerRow = table.querySelector('thead tr');
    const dataRows = table.querySelectorAll('tbody tr');
    
    // Add header
    const newHeader = document.createElement('th');
    newHeader.textContent = 'New Column';
    headerRow.appendChild(newHeader);
    
    // Add data cells
    dataRows.forEach(row => {
        const newCell = document.createElement('td');
        newCell.innerHTML = '<input type="text" class="table-input-cell" placeholder="Enter data">';
        row.appendChild(newCell);
    });
}

function editTable(button) {
    const table = button.closest('.table-container').querySelector('table');
    table.classList.toggle('editing');
    
    if (table.classList.contains('editing')) {
        button.textContent = 'Save Table';
        table.style.border = '2px solid #3b82f6';
    } else {
        button.textContent = 'Edit Table';
        table.style.border = '1px solid #d1d5db';
    }
}

function saveProgress() {
    // Collect all answers
    const answers = {};
    document.querySelectorAll('.question-item').forEach(item => {
        const questionId = item.getAttribute('data-question-id');
        const textarea = item.querySelector('.question-textarea');
        const tableInputs = item.querySelectorAll('.table-input-cell');
        
        if (textarea) {
            answers[questionId] = textarea.value;
        } else if (tableInputs.length > 0) {
            answers[questionId] = Array.from(tableInputs).map(input => input.value);
        }
    });
    
    // Save to localStorage
    localStorage.setItem('brsrAnswers', JSON.stringify(answers));
    
    // Show success message
    alert('Progress saved successfully!');
}

function nextSection() {
    // Navigate to next section logic
    alert('Moving to next section...');
}

function goBackToPrinciple(principleId) {
    loadPrincipleSubsections(principleId);
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    generateBRSRSectionsHTML();
    console.log('BRSR Complete Questionnaire initialized');
});
