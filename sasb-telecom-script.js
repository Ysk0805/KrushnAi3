// SASB Telecommunication Services Questionnaire Script

// SASB Standards Data for Telecommunication Services
const sasbStandards = {
    "Environmental Footprint of Operations": {
        "TC-TL-130a.1 — (1) Total energy consumed, (2) percentage grid electricity, (3) percentage renewable": {
            questions: [
                "Report total energy consumed during the reporting period (gigajoules).",
                "Report the percentage of total energy sourced from grid electricity (%).",
                "Report the percentage of total energy sourced from renewable sources (%)."
            ]
        }
    },
    "Data Privacy": {
        "TC-TL-220a.1 — Description of policies and practices relating to targeted advertising and customer privacy": {
            questions: [
                "Describe policies and practices for targeted/behavioural advertising and customer privacy, including data collection, use, retention, consent mechanisms, and oversight."
            ]
        },
        "TC-TL-220a.2 — Number of customers whose information is used for secondary purposes": {
            questions: [
                "State the number of customers whose information was used for secondary purposes during the reporting period, and define \"secondary purposes\" as applied."
            ]
        },
        "TC-TL-220a.3 — Total amount of monetary losses as a result of legal proceedings associated with customer privacy": {
            questions: [
                "Report the total monetary losses resulting from legal proceedings associated with customer privacy during the reporting period (reporting currency), and briefly describe the nature, context, and any corrective actions."
            ]
        },
        "TC-TL-220a.4 — (1) Number of law-enforcement requests for customer information; (2) number of customers whose information was requested; (3) percentage resulting in disclosure": {
            questions: [
                "Report the number of law-enforcement requests for customer information received during the reporting period (count of unique requests).",
                "Report the number of customers whose information was requested by law enforcement during the reporting period (unique customers).",
                "Report the percentage of law-enforcement requests that resulted in disclosure to the requesting party (%)."
            ]
        }
    },
    "Data Security": {
        "TC-TL-230a.1 — (1) Number of data breaches; (2) percentage that are personal data breaches; (3) number of customers affected": {
            questions: [
                "Report the total number of data breaches during the reporting period.",
                "Of the total data breaches, report the percentage that were personal data breaches (%).",
                "Report the number of customers affected by personal data breaches (unique customers).",
                "Briefly describe corrective actions implemented in response to the data breaches (e.g., operational, process, partner, training, or technology changes)."
            ]
        },
        "TC-TL-230a.2 — Description of approach to identifying and addressing data security risks, including use of third-party cybersecurity standards": {
            questions: [
                "Describe the approach to identifying and addressing data security risks (governance, risk assessment, prevention, detection, response, and third-party/vendor risk), including any third-party cybersecurity standards or frameworks used."
            ]
        }
    },
    "Product End-of-life Management": {
        "TC-TL-440a.1 — (1) Materials recovered through take-back programmes, and percentage of recovered materials that were (2) reused, (3) recycled, and (4) landfilled": {
            questions: [
                "Report the total mass of materials recovered through take-back programmes (metric tonnes).",
                "Of the recovered materials, report the percentage reused (%).",
                "Of the recovered materials, report the percentage recycled (%).",
                "Of the recovered materials, report the percentage landfilled (%)."
            ]
        }
    },
    "Competitive Behaviour & Open Internet": {
        "TC-TL-520a.1 — Total amount of monetary losses as a result of legal proceedings associated with anti-competitive behaviour regulations": {
            questions: [
                "Report the total monetary losses resulting from legal proceedings associated with anti-competitive behaviour regulations during the reporting period (reporting currency), and briefly describe the nature, context, and any corrective actions."
            ]
        },
        "TC-TL-520a.2 — Average actual sustained download speed of (1) owned and commercially-associated content and (2) non-associated content": {
            questions: [
                "Report the average actual sustained download speed for owned and commercially-associated content (Megabits per second).",
                "Report the average actual sustained download speed for non-associated content (Megabits per second).",
                "Describe the methodology used to measure download speeds (period, sample size, peak vs non-peak, treatment of throttling/burst speeds, accuracy limits)."
            ]
        },
        "TC-TL-520a.3 — Description of risks and opportunities associated with net neutrality, paid peering, zero-rating, and related practices": {
            questions: [
                "Describe risks and opportunities associated with net neutrality, paid peering, zero-rating, and related practices."
            ]
        }
    },
    "Managing Systemic Risks from Technology Disruptions": {
        "TC-TL-550a.1 — (1) System average interruption duration, (2) system average interruption frequency, and (3) customer average interruption duration": {
            questions: [
                "Report system average interruption duration for the reporting period (minutes).",
                "Report system average interruption frequency for the reporting period (number).",
                "Report customer average interruption duration for the reporting period (minutes).",
                "For each significant performance issue or service disruption, briefly describe the duration, extent of impact, root cause, and corrective actions."
            ]
        },
        "TC-TL-550a.2 — Discussion of systems to provide unimpeded service during service disruptions": {
            questions: [
                "Describe systems and measures designed to provide unimpeded service during service disruptions (e.g., redundancy, backup power, disaster recovery, failover, and testing)."
            ]
        }
    },
    "Activity Metrics": {
        "TC-TL-000.A — Number of wireless subscribers": {
            questions: [
                "Report the number of wireless subscribers (count)."
            ]
        },
        "TC-TL-000.B — Number of wireline subscribers": {
            questions: [
                "Report the number of wireline subscribers (count)."
            ]
        },
        "TC-TL-000.C — Number of broadband subscribers": {
            questions: [
                "Report the number of broadband subscribers (count)."
            ]
        },
        "TC-TL-000.D — Network traffic": {
            questions: [
                "Report total network traffic for the reporting period (petabytes)."
            ]
        }
    }
};

// Global variables
let currentSection = null;
let currentStandard = null;
let answers = {};
let customQuestions = [];

// Initialize the questionnaire
function initializeQuestionnaire() {
    console.log('Initializing SASB Telecommunication Services Questionnaire...');
    
    // Validate user selection
    const validation = validateUserSelection();
    if (!validation.isValid) {
        showValidationMessage(validation.message, 'error');
        setTimeout(() => {
            window.location.href = validation.redirectUrl;
        }, 3000);
        return;
    }
    
    // Show validation success message
    showValidationMessage('Valid industry selection: Telecommunication Services', 'success');
    
    // Load saved answers
    loadAnswers();
    
    // Setup SASB sections
    renderSasbSections();
    
    // Setup event listeners
    setupEventListeners();
    
    console.log('SASB Telecommunication Services Questionnaire initialized successfully');
}

// Validate user selection before proceeding
function validateUserSelection() {
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    
    // Check if user has selected the correct path
    if (selectedSasbCategory !== 'technology-communication') {
        return {
            isValid: false,
            message: 'Invalid SASB category selected. This questionnaire is only for Technology & Communications sector.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    if (!selectedSasbIndustry) {
        return {
            isValid: false,
            message: 'No SASB industry selected. Please select an industry first.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    try {
        const industryData = JSON.parse(selectedSasbIndustry);
        if (industryData.industryName !== 'Telecommunication Services') {
            return {
                isValid: false,
                message: `This questionnaire is specifically for "Telecommunication Services" industry. You selected "${industryData.industryName}". Please select the correct industry.`,
                redirectUrl: 'data-upload.html'
            };
        }
    } catch (error) {
        return {
            isValid: false,
            message: 'Invalid industry selection data. Please select an industry again.',
            redirectUrl: 'data-upload.html'
        };
    }
    
    return { isValid: true };
}

// Show validation message
function showValidationMessage(message, type) {
    const validationHeader = document.getElementById('validation-header');
    if (!validationHeader) return;
    
    const messageClass = type === 'success' ? 'success' : 'error';
    validationHeader.innerHTML = `
        <div class="validation-message ${messageClass}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                ${type === 'success' 
                    ? '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                    : '<path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                }
            </svg>
            ${message}
        </div>
    `;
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
    
    // Clear and populate questions container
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
                Save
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
            <div class="question-actions">
                <button class="btn-edit" onclick="editQuestion('${standardCode}-${questionIndex}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Edit
                </button>
                <button class="btn-not-relevant" onclick="markNotRelevant('${standardCode}-${questionIndex}')">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Not Relevant
                </button>
            </div>
        </div>
        <div class="question-content">
            <div class="question-text">${questionText}</div>
            <textarea class="answer-input" data-question-id="${answerKey}" placeholder="Enter your answer here...">${savedAnswer}</textarea>
        </div>
    `;
    
    return questionDiv;
}

// Edit question functionality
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
    localStorage.setItem('telecom-answers', JSON.stringify(answers));
    localStorage.setItem('telecom-custom-questions', JSON.stringify(customQuestions));
    
    // Show success message
    alert('Answers saved successfully!');
    
    console.log('Answers saved:', answers);
    console.log('Custom questions:', customQuestions);
}

// Load saved answers
function loadAnswers() {
    const savedAnswers = localStorage.getItem('telecom-answers');
    const savedCustomQuestions = localStorage.getItem('telecom-custom-questions');
    
    if (savedAnswers) {
        answers = JSON.parse(savedAnswers);
    }
    
    if (savedCustomQuestions) {
        customQuestions = JSON.parse(savedCustomQuestions);
    }
}

// Back to sections
function backToSections() {
    const questionsContainer = document.getElementById('questions-container');
    questionsContainer.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <h3>Welcome to the SASB Telecommunication Services Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Telecommunication Services sector. Click on any section in the left sidebar to begin answering questions.</p>
        </div>
    `;
    
    // Reset content header
    document.getElementById('content-title').textContent = 'Select a section to begin';
    document.getElementById('content-description').textContent = 'Choose a disclosure topic or activity metric from the left sidebar to view and answer questions.';
    
    // Reset current section
    currentSection = null;
    currentStandard = null;
}

// Go back to data upload page
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeQuestionnaire);
