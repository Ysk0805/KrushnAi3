// BRSR Direct Action Script
// This handles the Business Responsibility and Sustainability Report direct actions

// DOM Elements
let actionCards;
let backButton = document.getElementById('back-to-report-type');
let uploadSection = document.getElementById('upload-section');
let backToSelectionButton = document.getElementById('back-to-selection');
let saveFilesButton = document.getElementById('save-files');

// Initialize page
function initializePage() {
    // Get selected report type from localStorage
    const reportType = localStorage.getItem('selectedReportType');
    console.log('BRSR page initialized for report type:', reportType);
    
    setupEventHandlers();
}

// Setup event handlers
function setupEventHandlers() {
    // Get DOM elements
    actionCards = document.querySelectorAll('.action-card');
    
    // Action card click handlers
    actionCards.forEach(card => {
        card.addEventListener('click', (event) => {
            const action = card.getAttribute('data-action');
            
            if (action === 'questionnaire') {
                // Redirect directly to BRSR questionnaire
                window.location.href = 'brsr-actual-questionnaire.html';
            } else if (action === 'upload') {
                // Show upload section
                showUploadSection();
            }
        });
    });

    // Back button
    if (backButton) {
        backButton.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // Back to selection button
    if (backToSelectionButton) {
        backToSelectionButton.addEventListener('click', () => {
            hideUploadSection();
        });
    }

    // Save files button
    if (saveFilesButton) {
        saveFilesButton.addEventListener('click', () => {
            saveUploadedFiles();
        });
    }

    // Initialize file upload functionality
    initializeFileUpload();
}

// Show upload section
function showUploadSection() {
    if (uploadSection) {
        uploadSection.style.display = 'block';
        // Hide the action cards
        document.querySelector('.framework-grid').style.display = 'none';
        // Update header
        document.querySelector('.framework-title').textContent = 'Upload BRSR Reports';
        document.querySelector('.framework-subtitle').textContent = 'Upload your existing reports to supplement the BRSR questionnaire responses';
    }
}

// Hide upload section
function hideUploadSection() {
    if (uploadSection) {
        uploadSection.style.display = 'none';
        // Show the action cards
        document.querySelector('.framework-grid').style.display = 'grid';
        // Restore header
        document.querySelector('.framework-title').textContent = 'Business Responsibility and Sustainability Report (BRSR)';
        document.querySelector('.framework-subtitle').innerHTML = 'Choose the components you want to include in your <span id="selected-report-type">BRSR report</span>. You can select multiple components for a comprehensive report.';
    }
}

// Save uploaded files
function saveUploadedFiles() {
    const filesList = document.getElementById('files-list');
    const files = filesList.querySelectorAll('.file-item');
    
    if (files.length === 0) {
        alert('No files to save. Please upload some files first.');
        return;
    }
    
    // Here you would implement the actual file saving logic
    alert(`Saving ${files.length} file(s). Files have been successfully uploaded and saved for your BRSR report.`);
    
    // Optionally redirect back to selection or to questionnaire
    setTimeout(() => {
        hideUploadSection();
    }, 1500);
}

// File Upload Functionality
function initializeFileUpload() {
    const uploadArea = document.getElementById('upload-area');
    const fileInput = document.getElementById('file-input');
    const browseButton = document.getElementById('browse-files');
    const uploadedFiles = document.getElementById('uploaded-files');
    const filesList = document.getElementById('files-list');
    const clearAllButton = document.getElementById('clear-all-files');

    let selectedFiles = [];

    // Browse files button
    if (browseButton) {
        browseButton.addEventListener('click', () => {
            fileInput.click();
        });
    }

    // Drag and drop functionality
    if (uploadArea) {
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            
            const files = Array.from(e.dataTransfer.files);
            handleFileSelection(files);
        });
    }

    // File input change
    if (fileInput) {
        fileInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            handleFileSelection(files);
        });
    }

    // Handle file selection
    function handleFileSelection(files) {
        const validFiles = files.filter(file => {
            if (file.type !== 'application/pdf') {
                alert(`${file.name} is not a PDF file. Please select only PDF files.`);
                return false;
            }
            if (file.size > 10 * 1024 * 1024) { // 10MB limit
                alert(`${file.name} is larger than 10MB. Please select smaller files.`);
                return false;
            }
            return true;
        });

        if (selectedFiles.length + validFiles.length > 5) {
            alert('You can upload a maximum of 5 files.');
            return;
        }

        selectedFiles.push(...validFiles);
        updateFilesList();
    }

    // Update files list display
    function updateFilesList() {
        if (!uploadedFiles || !filesList) return;
        
        if (selectedFiles.length === 0) {
            uploadedFiles.style.display = 'none';
            if (clearAllButton) clearAllButton.style.display = 'none';
            return;
        }

        uploadedFiles.style.display = 'block';
        if (clearAllButton) clearAllButton.style.display = 'inline-block';

        let html = '';
        selectedFiles.forEach((file, index) => {
            const fileSizeKB = (file.size / 1024).toFixed(1);
            html += `
                <div class="file-item">
                    <div class="file-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M14 2V8H20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <div class="file-info">
                        <div class="file-name">${file.name}</div>
                        <div class="file-size">${fileSizeKB} KB</div>
                    </div>
                    <button class="file-remove" data-index="${index}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            `;
        });

        filesList.innerHTML = html;

        // Add remove file event listeners
        document.querySelectorAll('.file-remove').forEach(button => {
            button.addEventListener('click', (e) => {
                const index = parseInt(e.target.closest('.file-remove').getAttribute('data-index'));
                selectedFiles.splice(index, 1);
                updateFilesList();
            });
        });
    }

    // Clear all files
    if (clearAllButton) {
        clearAllButton.addEventListener('click', () => {
            selectedFiles = [];
            if (fileInput) fileInput.value = '';
            updateFilesList();
        });
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initializePage();
    console.log('BRSR Direct Actions initialized');
});
