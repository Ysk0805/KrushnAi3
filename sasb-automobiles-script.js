// SASB Automobiles Questionnaire Script

const sasbStandards = {
    "Product Safety": {
        "TR-AU-250a.1 — Percentage of vehicle models rated by NCAP programs with an overall 5-star safety rating, by region": {
            questions: [
                "Provide for the reporting period and by region- The percentage of vehicle models rated by NCAP programs with an overall 5-star safety rating."
            ]
        },
        "TR-AU-250a.2 — Number of safety-related defect complaints; percentage investigated": {
            questions: [
                "Provide total number of safety-related defect complaints received.",
                "Provide percentage of those complaints that were investigated."
            ]
        },
        "TR-AU-250a.3 — Number of vehicles recalled": {
            questions: [
                "Provide Total number of vehicles recalled."
            ]
        }
    },
    "Labor Practices": {
        "TR-AU-310a.1 — Percentage of active workforce covered under collective bargaining agreements": {
            questions: [
                "Provide percentage of the active workforce covered under collective bargaining agreements."
            ]
        },
        "TR-AU-310a.2 — (1) Number of work stoppages; (2) total days idle": {
            questions: [
                "Provide number of work stoppages.",
                "Provide Total days idle due to work stoppages."
            ]
        }
    },
    "Fuel Economy & Use-Phase Emissions": {
        "TR-AU-410a.1 — Sales-weighted average passenger fleet fuel economy, by region": {
            questions: [
                "Provide for the reporting period and by region- The sales-weighted average fuel economy of the passenger vehicle fleet (provide units used, e.g., mpg, L/100 km, gCO₂/km, km/L)."
            ]
        },
        "TR-AU-410a.2 — Number of vehicles sold: (1) ZEV; (2) hybrid; (3) plug-in hybrid": {
            questions: [
                "Number of zero-emission vehicles (ZEV) sold.",
                "Number of hybrid vehicles sold.",
                "Number of plug-in hybrid vehicles sold."
            ]
        },
        "TR-AU-410a.3 — Discussion of strategy for managing fleet fuel economy and emissions risks and opportunities": {
            questions: [
                "Describe your strategy for managing fleet fuel economy and emissions risks and opportunities (e.g., vehicles’ emissions targets, powertrain mix, technology investments, policy considerations)."
            ]
        }
    },
    "Materials Sourcing": {
        "TR-AU-440a.1 — Description of the management of risks associated with the use of critical materials": {
            questions: [
                "How does the company manage risks related to critical materials (e.g., identification, assessment, mitigation, supplier due diligence, traceability, substitution, recycling)?"
            ]
        }
    },
    "Materials Efficiency & Recycling": {
        "TR-AU-440b.1 — Total amount of waste from manufacturing; percentage recycled": {
            questions: [
                "Provide Total amount of manufacturing waste generated (metric tons).",
                "Provide Percentage of that waste that was recycled."
            ]
        },
        "TR-AU-440b.2 — Weight of end-of-life material recovered; percentage recycled": {
            questions: [
                "Provide Total weight of end-of-life materials recovered (metric tons).",
                "Provide Percentage of those materials that were recycled."
            ]
        },
        "TR-AU-440b.3 — Average recyclability of vehicles sold": {
            questions: [
                "Provide Average recyclability of vehicles sold, expressed as a percentage per sales-weighted metric ton."
            ]
        }
    },
    "Activity Metrics": {
        "TR-AU-000.A — Number of vehicles manufactured": {
            questions: [
                "Provide Total number of vehicles manufactured."
            ]
        },
        "TR-AU-000.B — Number of vehicles sold": {
            questions: [
                "Provide Total number of vehicles sold."
            ]
        }
    }
};

let currentSection = null;
let currentStandard = null;
let answers = {};
let customQuestions = [];

function initializeQuestionnaire() {
    const validation = validateUserSelection();
    if (!validation.isValid) {
        showValidationMessage(validation.message, 'error');
        setTimeout(() => { window.location.href = validation.redirectUrl; }, 3000);
        return;
    }
    showValidationMessage('Valid industry selection: Automobiles', 'success');
    loadAnswers();
    renderSasbSections();
    setupEventListeners();
}

function validateUserSelection() {
    const selectedSasbCategory = localStorage.getItem('selectedSasbCategory');
    const selectedSasbIndustry = localStorage.getItem('selectedSasbIndustry');
    if (selectedSasbCategory !== 'transportation') {
        return { isValid: false, message: 'Invalid SASB category selected. This questionnaire is only for Transportation sector.', redirectUrl: 'data-upload.html' };
    }
    if (!selectedSasbIndustry) {
        return { isValid: false, message: 'No SASB industry selected. Please select an industry first.', redirectUrl: 'data-upload.html' };
    }
    try {
        const industryData = JSON.parse(selectedSasbIndustry);
        if (industryData.industryName !== 'Automobiles') {
            return { isValid: false, message: `This questionnaire is specifically for "Automobiles" industry. You selected "${industryData.industryName}".`, redirectUrl: 'data-upload.html' };
        }
    } catch {
        return { isValid: false, message: 'Invalid industry selection data. Please select an industry again.', redirectUrl: 'data-upload.html' };
    }
    return { isValid: true };
}

function showValidationMessage(message, type) {
    const el = document.getElementById('validation-header');
    if (!el) return;
    const messageClass = type === 'success' ? 'success' : 'error';
    el.innerHTML = `
        <div class="validation-message ${messageClass}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                ${type === 'success'
                    ? '<path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
                    : '<path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'}
            </svg>
            ${message}
        </div>`;
}

function renderSasbSections() {
    const container = document.getElementById('sasb-sections');
    container.innerHTML = '';
    const disclosureHeader = document.createElement('div');
    disclosureHeader.className = 'category-header';
    disclosureHeader.innerHTML = '<h4>Disclosure Topics</h4>';
    container.appendChild(disclosureHeader);
    Object.keys(sasbStandards).forEach(sectionName => {
        if (sectionName !== 'Activity Metrics') container.appendChild(createSectionElement(sectionName));
    });
    const metricsHeader = document.createElement('div');
    metricsHeader.className = 'category-header';
    metricsHeader.innerHTML = '<h4>Activity Metrics</h4>';
    container.appendChild(metricsHeader);
    container.appendChild(createSectionElement('Activity Metrics'));
}

function createSectionElement(sectionName) {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'sasb-section';
    const header = document.createElement('div');
    header.className = 'section-header';
    header.onclick = () => toggleSection(sectionName);
    header.innerHTML = `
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
        </div>`;
    const sub = document.createElement('div');
    sub.className = 'sub-standards';
    sub.style.display = 'none';
    Object.keys(sasbStandards[sectionName]).forEach(standardKey => {
        const disclosure = document.createElement('div');
        disclosure.className = 'disclosure-type';
        disclosure.onclick = (e) => { e.stopPropagation(); showQuestions(sectionName, standardKey, sasbStandards[sectionName][standardKey]); };
        disclosure.innerHTML = `
            <div class="disclosure-icon">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
            <span>${standardKey}</span>`;
        sub.appendChild(disclosure);
    });
    sectionDiv.appendChild(header);
    sectionDiv.appendChild(sub);
    return sectionDiv;
}

function toggleSection(sectionName) {
    const sectionElement = event.currentTarget.closest('.sasb-section');
    const sub = sectionElement.querySelector('.sub-standards');
    const header = sectionElement.querySelector('.section-header');
    if (sub.style.display === 'none') { sub.style.display = 'block'; header.classList.add('expanded'); }
    else { sub.style.display = 'none'; header.classList.remove('expanded'); }
}

function showQuestions(sectionName, standardKey, standard) {
    currentSection = sectionName; currentStandard = standardKey;
    const code = standardKey.split(' — ')[0];
    document.getElementById('content-title').textContent = standardKey;
    document.getElementById('content-description').textContent = `Answer the following questions for ${code}`;
    const container = document.getElementById('questions-container');
    container.innerHTML = '';
    standard.questions.forEach((q, i) => container.appendChild(createQuestionElement(code, i, q)));
    const actions = document.createElement('div');
    actions.className = 'section-actions';
    actions.innerHTML = `
        <button class="btn btn-secondary" onclick="backToSections()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Back to Sections
        </button>
        <div style="display: flex; gap: 1rem;">
            <button class="btn-add-question" onclick="addCustomQuestion()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Add Question</button>
            <button class="btn btn-primary" onclick="saveAnswers()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3H16L21 8V19C21 20.1046 20.1046 21 19 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 21V13H7V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 3V8H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Save</button>
        </div>`;
    container.appendChild(actions);
}

function createQuestionElement(code, index, text) {
    const div = document.createElement('div');
    div.className = 'question-item';
    div.id = `question-${code}-${index}`;
    const key = `${code}-${index}`;
    const saved = answers[key] || '';
    div.innerHTML = `
        <div class="question-header">
            <div class="question-code">${code}</div>
            <div class="question-actions">
                <button class="btn-edit" onclick="editQuestion('${code}-${index}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Edit</button>
                <button class="btn-not-relevant" onclick="markNotRelevant('${code}-${index}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Not Relevant</button>
            </div>
        </div>
        <div class="question-content">
            <div class="question-text">${text}</div>
            <textarea class="answer-input" data-question-id="${key}" placeholder="Enter your answer here...">${saved}</textarea>
        </div>`;
    return div;
}

function editQuestion(id) {
    const el = document.getElementById(`question-${id}`);
    const qt = el.querySelector('.question-text');
    const current = qt.textContent;
    const next = prompt('Edit question text:', current);
    if (next && next.trim() !== current) {
        qt.textContent = next.trim();
        answers[`${id}-edited`] = next.trim();
        saveAnswers();
    }
}

function markNotRelevant(id) {
    const el = document.getElementById(`question-${id}`);
    const input = el.querySelector('.answer-input');
    input.value = 'Not Relevant';
    input.style.backgroundColor = '#f8f9fa';
    input.style.color = '#6c757d';
    input.disabled = true;
    answers[id] = 'Not Relevant';
    saveAnswers();
}

function addCustomQuestion() {
    const text = prompt('Enter your custom question:');
    if (text && text.trim()) {
        const id = `custom-${Date.now()}`;
        customQuestions.push({ id, text: text.trim(), standard: currentStandard || 'Custom' });
        const container = document.getElementById('questions-container');
        const actions = container.querySelector('.section-actions');
        const node = createQuestionElement('CUSTOM', customQuestions.length - 1, text.trim());
        node.id = `question-${id}`;
        node.querySelector('.question-code').textContent = 'CUSTOM';
        container.insertBefore(node, actions);
    }
}

function saveAnswers() {
    document.querySelectorAll('.answer-input').forEach(input => {
        const qid = input.getAttribute('data-question-id');
        if (qid) answers[qid] = input.value;
    });
    localStorage.setItem('automobiles-answers', JSON.stringify(answers));
    localStorage.setItem('automobiles-custom-questions', JSON.stringify(customQuestions));
    alert('Answers saved successfully!');
}

function loadAnswers() {
    const a = localStorage.getItem('automobiles-answers');
    const c = localStorage.getItem('automobiles-custom-questions');
    if (a) answers = JSON.parse(a);
    if (c) customQuestions = JSON.parse(c);
}

function backToSections() {
    const container = document.getElementById('questions-container');
    container.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#f97316" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <h3>Welcome to the SASB Automobiles Questionnaire</h3>
            <p>This questionnaire covers all SASB disclosure topics and activity metrics for the Automobiles sector. Click on any section in the left sidebar to begin answering questions.</p>
        </div>`;
    document.getElementById('content-title').textContent = 'Select a section to begin';
    document.getElementById('content-description').textContent = 'Choose a disclosure topic or activity metric from the left sidebar to view and answer questions.';
    currentSection = null; currentStandard = null;
}

function goBackToDataUpload() { window.location.href = 'data-upload.html'; }

function setupEventListeners() {
    document.addEventListener('input', function(e) {
        if (e.target.classList.contains('answer-input')) {
            const id = e.target.getAttribute('data-question-id');
            if (id) answers[id] = e.target.value;
        }
    });
}

document.addEventListener('DOMContentLoaded', initializeQuestionnaire);

