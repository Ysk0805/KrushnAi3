// Additional Questions Script

// State management
let customQuestions = [];
let questionCounter = 1;

// DOM Elements
const customQuestionsList = document.getElementById('custom-questions-list');
const addQuestionForm = document.getElementById('add-question-form');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadCustomQuestions();
    renderQuestions();
});

// Load custom questions from localStorage
function loadCustomQuestions() {
    const saved = localStorage.getItem('customQuestions');
    if (saved) {
        try {
            customQuestions = JSON.parse(saved);
            questionCounter = Math.max(...customQuestions.map(q => q.id), 0) + 1;
        } catch (error) {
            console.error('Error loading custom questions:', error);
            customQuestions = [];
        }
    }
}

// Save custom questions to localStorage
function saveCustomQuestions() {
    localStorage.setItem('customQuestions', JSON.stringify(customQuestions));
}

// Render all custom questions
function renderQuestions() {
    if (customQuestions.length === 0) {
        customQuestionsList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <h3>No custom questions yet</h3>
                <p>Click "Add New Question" to create your first custom question</p>
            </div>
        `;
        return;
    }
    
    customQuestionsList.innerHTML = '';
    customQuestions.forEach(question => {
        const questionElement = createQuestionElement(question);
        customQuestionsList.appendChild(questionElement);
    });
}

// Create question element
function createQuestionElement(question) {
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question-item';
    questionDiv.dataset.questionId = question.id;
    
    questionDiv.innerHTML = `
        <div class="question-header">
            <div class="question-info">
                <div class="question-number">Question ${question.id}</div>
                <div class="question-text">${question.text}</div>
                <div class="question-meta">
                    ${question.category ? `<span class="question-category">${question.category}</span>` : ''}
                    <span class="question-type">Text Response</span>
                </div>
            </div>
            <div class="question-actions">
                <button class="btn-edit" onclick="editQuestion(${question.id})" title="Edit question">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <button class="btn-delete" onclick="deleteQuestion(${question.id})" title="Delete question">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
            </div>
        </div>
        <div class="answer-section">
            ${createAnswerInput(question)}
        </div>
    `;
    
    return questionDiv;
}

// Create answer input based on question type
function createAnswerInput(question) {
    const savedAnswer = question.answer || '';
    const savedTableData = question.tableData || null;
    
    return `
        <label class="answer-label">Your Answer:</label>
        <textarea class="answer-textarea" 
                  onchange="updateQuestionAnswer(${question.id}, this.value)"
                  placeholder="Enter your answer here...">${savedAnswer}</textarea>
        
        <div class="table-options">
            <button type="button" class="btn-add-table" onclick="toggleTableForQuestion(${question.id})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 3h18v18H3zM21 9H3M21 15H3M9 3v18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                ${savedTableData ? 'Edit Table' : 'Add Table'}
            </button>
        </div>
        
        ${savedTableData ? createTableEditor(question.id, savedTableData) : ''}
    `;
}

// Create table editor
function createTableEditor(questionId, tableData) {
    const rows = tableData.rows || 3;
    const columns = tableData.columns || 3;
    const headers = tableData.headers || Array.from({length: columns}, (_, i) => `Column ${i + 1}`);
    const data = tableData.data || Array.from({length: rows}, () => Array.from({length: columns}, () => ''));
    
    return `
        <div class="table-editor" id="table-editor-${questionId}">
            <div class="table-controls">
                <div class="table-control-group">
                    <label>Columns:</label>
                    <button type="button" onclick="addColumn(${questionId})" class="btn-table-control">+</button>
                    <button type="button" onclick="removeColumn(${questionId})" class="btn-table-control">-</button>
                </div>
                <div class="table-control-group">
                    <label>Rows:</label>
                    <button type="button" onclick="addRow(${questionId})" class="btn-table-control">+</button>
                    <button type="button" onclick="removeRow(${questionId})" class="btn-table-control">-</button>
                </div>
                <button type="button" onclick="hideTableEditor(${questionId})" class="btn-remove-table">Remove Table</button>
            </div>
            <div class="table-wrapper">
                <table class="editable-table">
                    <thead>
                        <tr>
                            ${headers.map((header, colIndex) => `
                                <th>
                                    <input type="text" value="${header}" 
                                           onchange="updateTableHeader(${questionId}, ${colIndex}, this.value)"
                                           class="table-header-input">
                                </th>
                            `).join('')}
                        </tr>
                    </thead>
                    <tbody>
                        ${data.map((row, rowIndex) => `
                            <tr>
                                ${row.map((cell, colIndex) => `
                                    <td>
                                        <input type="text" value="${cell}" 
                                               onchange="updateTableCell(${questionId}, ${rowIndex}, ${colIndex}, this.value)"
                                               class="table-cell-input">
                                    </td>
                                `).join('')}
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Toggle table for question
function toggleTableForQuestion(questionId) {
    const question = customQuestions.find(q => q.id === questionId);
    if (!question) return;
    
    const tableEditor = document.getElementById(`table-editor-${questionId}`);
    
    if (tableEditor) {
        // Table exists, hide it
        tableEditor.remove();
        delete question.tableData;
    } else {
        // Create new table
        if (!question.tableData) {
            question.tableData = {
                rows: 3,
                columns: 3,
                headers: ['Column 1', 'Column 2', 'Column 3'],
                data: Array.from({length: 3}, () => Array.from({length: 3}, () => ''))
            };
        }
        
        // Insert table editor after the table options
        const tableOptions = document.querySelector(`[onclick="toggleTableForQuestion(${questionId})"]`).parentElement;
        const tableEditorHtml = createTableEditor(questionId, question.tableData);
        tableOptions.insertAdjacentHTML('afterend', tableEditorHtml);
    }
    
    saveCustomQuestions();
}

// Hide table editor
function hideTableEditor(questionId) {
    const question = customQuestions.find(q => q.id === questionId);
    if (question) {
        delete question.tableData;
    }
    
    const tableEditor = document.getElementById(`table-editor-${questionId}`);
    if (tableEditor) {
        tableEditor.remove();
    }
    
    // Update the button text
    const button = document.querySelector(`[onclick="toggleTableForQuestion(${questionId})"]`);
    if (button) {
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3h18v18H3zM21 9H3M21 15H3M9 3v18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Add Table
        `;
    }
    
    saveCustomQuestions();
}

// Add column
function addColumn(questionId) {
    const question = customQuestions.find(q => q.id === questionId);
    if (!question || !question.tableData) return;
    
    question.tableData.columns++;
    question.tableData.headers.push(`Column ${question.tableData.columns}`);
    
    // Add column to each row
    question.tableData.data.forEach(row => {
        row.push('');
    });
    
    refreshTableEditor(questionId);
    saveCustomQuestions();
}

// Remove column
function removeColumn(questionId) {
    const question = customQuestions.find(q => q.id === questionId);
    if (!question || !question.tableData || question.tableData.columns <= 1) return;
    
    question.tableData.columns--;
    question.tableData.headers.pop();
    
    // Remove column from each row
    question.tableData.data.forEach(row => {
        row.pop();
    });
    
    refreshTableEditor(questionId);
    saveCustomQuestions();
}

// Add row
function addRow(questionId) {
    const question = customQuestions.find(q => q.id === questionId);
    if (!question || !question.tableData) return;
    
    question.tableData.rows++;
    question.tableData.data.push(Array.from({length: question.tableData.columns}, () => ''));
    
    refreshTableEditor(questionId);
    saveCustomQuestions();
}

// Remove row
function removeRow(questionId) {
    const question = customQuestions.find(q => q.id === questionId);
    if (!question || !question.tableData || question.tableData.rows <= 1) return;
    
    question.tableData.rows--;
    question.tableData.data.pop();
    
    refreshTableEditor(questionId);
    saveCustomQuestions();
}

// Update table header
function updateTableHeader(questionId, colIndex, value) {
    const question = customQuestions.find(q => q.id === questionId);
    if (question && question.tableData) {
        question.tableData.headers[colIndex] = value;
        saveCustomQuestions();
    }
}

// Update table cell
function updateTableCell(questionId, rowIndex, colIndex, value) {
    const question = customQuestions.find(q => q.id === questionId);
    if (question && question.tableData && question.tableData.data[rowIndex]) {
        question.tableData.data[rowIndex][colIndex] = value;
        saveCustomQuestions();
    }
}

// Refresh table editor
function refreshTableEditor(questionId) {
    const question = customQuestions.find(q => q.id === questionId);
    if (!question || !question.tableData) return;
    
    const tableEditor = document.getElementById(`table-editor-${questionId}`);
    if (tableEditor) {
        tableEditor.outerHTML = createTableEditor(questionId, question.tableData);
    }
}

// Update question answer
function updateQuestionAnswer(questionId, answer) {
    const question = customQuestions.find(q => q.id === questionId);
    if (question) {
        question.answer = answer;
        saveCustomQuestions();
    }
}

// Update table answer
function updateTableAnswer(questionId, rowIndex, colIndex, value) {
    const question = customQuestions.find(q => q.id === questionId);
    if (question) {
        if (!question.answer) {
            question.answer = Array.from({length: question.tableRows}, () => 
                Array.from({length: question.tableColumns}, () => '')
            );
        }
        question.answer[rowIndex][colIndex] = value;
        saveCustomQuestions();
    }
}

// Show add question form
function showAddQuestionForm() {
    addQuestionForm.style.display = 'block';
    addQuestionForm.scrollIntoView({ behavior: 'smooth' });
    
    // Reset form
    document.getElementById('question-text').value = '';
    document.getElementById('question-category').value = '';
    const ans = document.getElementById('question-answer');
    if (ans) ans.value = '';
    // Clear any form table editor state
    const mount = document.getElementById('form-table-editor-container');
    if (mount) mount.innerHTML = '';
    
    // Remove editing flag
    delete addQuestionForm.dataset.editingId;
}

// Hide add question form
function hideAddQuestionForm() {
    addQuestionForm.style.display = 'none';
}


// Save custom question
function saveCustomQuestion() {
    const questionText = document.getElementById('question-text').value.trim();
    const category = document.getElementById('question-category').value;
    const initialAnswer = (document.getElementById('question-answer')?.value || '').trim();
    const editingId = addQuestionForm.dataset.editingId;
    
    if (!questionText) {
        alert('Please enter a question text.');
        return;
    }
    
    if (editingId) {
        // Update existing question
        const question = customQuestions.find(q => q.id == editingId);
        if (question) {
            question.text = questionText;
            question.category = category;
            if (initialAnswer) question.answer = initialAnswer;
            const formTable = getFormTableData();
            if (formTable) question.tableData = formTable; else delete question.tableData;
        }
    } else {
        // Create new question
        const question = {
            id: questionCounter++,
            text: questionText,
            category: category,
            answer: initialAnswer,
            createdAt: new Date().toISOString()
        };
        const formTable = getFormTableData();
        if (formTable) question.tableData = formTable;
        
        customQuestions.push(question);
    }
    
    saveCustomQuestions();
    renderQuestions();
    hideAddQuestionForm();
    // Reset inline form table
    const mount2 = document.getElementById('form-table-editor-container');
    if (mount2) mount2.innerHTML = '';
    
    // Show success message
    showNotification(editingId ? 'Question updated successfully!' : 'Question added successfully!', 'success');
}

// Edit question
function editQuestion(questionId) {
    const question = customQuestions.find(q => q.id === questionId);
    if (!question) return;
    
    // Populate form with question data
    document.getElementById('question-text').value = question.text;
    document.getElementById('question-category').value = question.category || '';
    const ans = document.getElementById('question-answer');
    if (ans) ans.value = question.answer || '';
    
    showAddQuestionForm();
    
    // Store the question ID for updating
    addQuestionForm.dataset.editingId = questionId;
}

// Inline Add-Question form table helpers
function toggleFormTable() {
    const mount = document.getElementById('form-table-editor-container');
    if (!mount) return;
    if (mount.childElementCount > 0) { mount.innerHTML = ''; return; }
    const tmp = {
        rows: 3,
        columns: 3,
        headers: ['Column 1','Column 2','Column 3'],
        data: Array.from({length: 3}, () => Array.from({length: 3}, () => ''))
    };
    // Reuse editor with id 'form' to avoid collisions
    mount.innerHTML = createTableEditor('form', tmp).replaceAll(`table-editor-form`, `table-editor-form`);
}

function getFormTableData() {
    const editor = document.getElementById('table-editor-form');
    if (!editor) return null;
    const headers = Array.from(editor.querySelectorAll('thead input.table-header-input')).map(i => i.value.trim());
    const rowsEls = Array.from(editor.querySelectorAll('tbody tr'));
    const data = rowsEls.map(tr => Array.from(tr.querySelectorAll('td input.table-cell-input')).map(i => i.value));
    return { rows: rowsEls.length, columns: headers.length, headers, data };
}

// Delete question
function deleteQuestion(questionId) {
    if (confirm('Are you sure you want to delete this question?')) {
        customQuestions = customQuestions.filter(q => q.id !== questionId);
        saveCustomQuestions();
        renderQuestions();
        showNotification('Question deleted successfully!', 'success');
    }
}

// Save all questions
function saveAllQuestions() {
    saveCustomQuestions();
    showNotification('All questions saved successfully!', 'success');
    
    // Export data as JSON
    const dataStr = JSON.stringify(customQuestions, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'custom-questions.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        font-weight: 500;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Go back to data upload
function goBackToDataUpload() {
    window.location.href = 'data-upload.html';
}
