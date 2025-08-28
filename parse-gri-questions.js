// Script to parse GRI questions from markdown file
// This will help us extract all questions systematically

const fs = require('fs');

// Read the markdown file
const markdownContent = fs.readFileSync('GRI General Sector.md', 'utf-8');

// Parse the content
const sections = markdownContent.split(/\*\*\[GRI \d+:/);

// Extract all standards and their questions
const griData = {};

sections.forEach((section, index) => {
    if (index === 0) return; // Skip the header
    
    const lines = section.split('\n');
    const titleLine = lines[0];
    
    // Extract standard number and name
    const match = titleLine.match(/^(.+?)\s+--\s*Questionnaire/);
    if (!match) return;
    
    const standardInfo = match[1].trim();
    const standardMatch = standardInfo.match(/^(.+?)\s+\((\d+)\)/);
    
    if (!standardMatch) return;
    
    const standardName = standardMatch[1].trim();
    const year = standardMatch[2];
    const standardNumber = standardName.match(/\d+/)[0];
    
    console.log(`Processing GRI ${standardNumber}: ${standardName} (${year})`);
    
    // Find management approach and topic disclosures
    const managementStartIndex = section.indexOf('Management Approach') || section.indexOf('Topic Management');
    const topicStartIndex = section.indexOf('Topic-Specific Disclosures') || section.indexOf('B.');
    
    // Parse management questions
    const managementQuestions = [];
    const topicQuestions = [];
    
    // Parse specific disclosures (201-1, 201-2, etc.)
    const disclosureMatches = section.match(/\*\*(\d{3}-\d+):\s*(.+?)\*\*/g);
    const disclosures = {};
    
    if (disclosureMatches) {
        disclosureMatches.forEach(match => {
            const disclosureMatch = match.match(/\*\*(\d{3}-\d+):\s*(.+?)\*\*/);
            if (disclosureMatch) {
                const disclosureId = disclosureMatch[1];
                const disclosureTitle = disclosureMatch[2];
                disclosures[disclosureId] = {
                    title: disclosureTitle,
                    questions: []
                };
            }
        });
    }
    
    griData[`gri-${standardNumber}`] = {
        name: standardName,
        year: year,
        managementQuestions,
        topicQuestions,
        disclosures
    };
});

// Write the parsed data to a JSON file
fs.writeFileSync('gri-parsed-data.json', JSON.stringify(griData, null, 2));
console.log('GRI data parsed and saved to gri-parsed-data.json');
