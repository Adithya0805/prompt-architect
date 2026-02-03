// ===== AI Prompt Architecture & Productivity Platform =====
// Main Application Logic

// Category definitions with keywords and metadata
const categories = {
    learning: {
        name: 'Learning',
        icon: '📚',
        color: 'learning',
        keywords: ['learn', 'understand', 'study', 'tutorial', 'explain', 'teach', 'education', 'course', 
                  'knowledge', 'master', 'beginner', 'advanced', 'fundamentals', 'basics', 'concepts'],
        phrases: ['how to', 'want to learn', 'help me understand', 'explain to me']
    },
    coding: {
        name: 'Coding',
        icon: '💻',
        color: 'coding',
        keywords: ['code', 'programming', 'function', 'algorithm', 'debug', 'implement', 'develop', 
                  'script', 'api', 'database', 'frontend', 'backend', 'javascript', 'python', 'java',
                  'refactor', 'optimize', 'fix bug', 'error'],
        phrases: ['write code', 'build application', 'create function', 'develop api']
    },
    maintenance: {
        name: 'Maintenance Planning',
        icon: '🔧',
        color: 'maintenance',
        keywords: ['maintain', 'plan', 'schedule', 'preventive', 'repair', 'upgrade', 'monitor',
                  'infrastructure', 'system', 'downtime', 'reliability', 'checklist'],
        phrases: ['maintenance plan', 'plan maintenance', 'system upkeep', 'preventive maintenance']
    },
    content: {
        name: 'Content Creation',
        icon: '✍️',
        color: 'content',
        keywords: ['write', 'article', 'blog', 'content', 'post', 'copy', 'marketing', 'social media',
                  'email', 'newsletter', 'creative', 'story', 'narrative', 'draft'],
        phrases: ['write article', 'create content', 'blog post', 'marketing copy']
    },
    research: {
        name: 'Research',
        icon: '🔍',
        color: 'research',
        keywords: ['research', 'analyze', 'investigate', 'explore', 'survey', 'data', 'findings',
                  'literature', 'scholarly', 'academic', 'study', 'comparison', 'review'],
        phrases: ['research on', 'analyze data', 'investigate topic', 'literature review']
    },
    career: {
        name: 'Career Prep',
        icon: '🎯',
        color: 'career',
        keywords: ['interview', 'resume', 'cv', 'job', 'career', 'hiring', 'application', 'portfolio',
                  'networking', 'salary', 'promotion', 'skills', 'recruiter'],
        phrases: ['prepare for interview', 'job application', 'career advice', 'resume review']
    },
    productivity: {
        name: 'Productivity',
        icon: '⚡',
        color: 'productivity',
        keywords: ['productivity', 'organize', 'manage', 'workflow', 'efficiency', 'task', 'goal',
                  'time management', 'prioritize', 'streamline', 'automate', 'optimize workflow'],
        phrases: ['increase productivity', 'manage tasks', 'improve workflow', 'time management']
    }
};

// Example data for the examples section
const examples = [
    {
        category: 'learning',
        requirement: 'I want to learn advanced React hooks and state management patterns for building scalable applications',
        prompt: `**Learning Objective**: Master Advanced React Hooks and State Management

**Context**: You are learning React at an advanced level with focus on hooks and state management patterns.

**Specific Topics to Cover**:
1. Advanced hooks (useCallback, useMemo, useReducer, useContext)
2. Custom hooks creation and best practices
3. State management patterns (Context API, Redux, Zustand)
4. Performance optimization techniques

**Learning Approach**:
- Start with clear explanations and concepts
- Provide practical code examples for each hook
- Include real-world use cases and scenarios
- Highlight common pitfalls and best practices
- Suggest hands-on exercises to reinforce learning

**Desired Outcome**: A comprehensive understanding with practical application ability.`
    },
    {
        category: 'coding',
        requirement: 'Build a REST API for user authentication with JWT tokens in Node.js',
        prompt: `**Development Task**: Create User Authentication REST API with JWT

**Technical Requirements**:
- Language/Framework: Node.js with Express
- Authentication: JWT (JSON Web Tokens)
- Endpoints: Register, Login, Logout, Refresh Token, Protected Routes

**Implementation Specifications**:
1. Set up Express server with necessary middleware
2. Implement user registration with password hashing (bcrypt)
3. Create login endpoint returning JWT access and refresh tokens
4. Add JWT verification middleware for protected routes
5. Implement token refresh mechanism
6. Include proper error handling and validation

**Code Quality Standards**:
- Follow RESTful conventions
- Include input validation
- Implement security best practices
- Add comments for complex logic
- Provide example API requests and responses

**Deliverables**: Complete, working code with explanation of key components.`
    },
    {
        category: 'content',
        requirement: 'Write an engaging blog post about the benefits of AI in healthcare',
        prompt: `**Content Creation Brief**: Blog Post on AI in Healthcare

**Target Audience**: General public with basic tech awareness, healthcare professionals

**Tone & Style**: 
- Informative yet accessible
- Engaging and optimistic
- Evidence-based with real examples

**Structure Requirements**:
1. Compelling headline that captures attention
2. Hook that establishes relevance
3. 3-5 main benefits with supporting examples
4. Real-world case studies or statistics
5. Conclusion with forward-looking perspective

**Key Points to Address**:
- Improved diagnostic accuracy
- Personalized treatment plans
- Operational efficiency
- Early disease detection
- Drug discovery acceleration

**Length**: 800-1200 words
**SEO Considerations**: Include relevant keywords naturally

**Deliverable**: Complete blog post ready for publication.`
    },
    {
        category: 'research',
        requirement: 'Research the environmental impact of electric vehicles compared to gasoline cars',
        prompt: `**Research Project**: Environmental Impact Analysis - EVs vs Gasoline Vehicles

**Research Objective**: Comprehensive comparison of environmental impacts between electric and gasoline vehicles.

**Key Research Areas**:
1. Carbon emissions (lifecycle analysis)
2. Manufacturing environmental cost
3. Energy source considerations
4. Battery production and disposal
5. Long-term sustainability factors

**Methodology**:
- Review recent peer-reviewed studies (last 5 years)
- Compare data from reliable sources (EPA, IEA, academic journals)
- Consider full lifecycle from production to disposal
- Include regional variations in energy grids

**Deliverable Format**:
- Executive summary with key findings
- Detailed comparison with data points
- Pros and cons of each option
- Citations and sources
- Conclusion with nuanced perspective

**Depth**: Comprehensive but accessible analysis suitable for informed decision-making.`
    }
];

// DOM elements
let requirementInput, analyzeBtn, resultsSection, categoryDisplay, explanationText, generatedPrompt, copyBtn, copyFeedback, charCount, examplesGrid;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeElements();
    attachEventListeners();
    loadExamples();
});

function initializeElements() {
    requirementInput = document.getElementById('requirementInput');
    analyzeBtn = document.getElementById('analyzeBtn');
    resultsSection = document.getElementById('resultsSection');
    categoryDisplay = document.getElementById('categoryDisplay');
    explanationText = document.getElementById('explanationText');
    generatedPrompt = document.getElementById('generatedPrompt');
    copyBtn = document.getElementById('copyBtn');
    copyFeedback = document.getElementById('copyFeedback');
    charCount = document.getElementById('charCount');
    examplesGrid = document.getElementById('examplesGrid');
}

function attachEventListeners() {
    requirementInput.addEventListener('input', updateCharCount);
    analyzeBtn.addEventListener('click', handleAnalyze);
    copyBtn.addEventListener('click', copyToClipboard);
    
    // Allow Enter + Ctrl/Cmd to trigger analysis
    requirementInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            handleAnalyze();
        }
    });
}

function updateCharCount() {
    const count = requirementInput.value.length;
    charCount.textContent = `${count} character${count !== 1 ? 's' : ''}`;
}

// Main analysis function
function handleAnalyze() {
    const input = requirementInput.value.trim();
    
    if (!input) {
        alert('Please enter a requirement to analyze.');
        return;
    }
    
    // Analyze the input
    const result = analyzeRequirement(input);
    
    // Generate prompt
    const prompt = generatePrompt(input, result.category);
    
    // Display results
    displayResults(result, prompt);
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// AI Analyzer Engine - Rule-based classification
function analyzeRequirement(input) {
    const lowerInput = input.toLowerCase();
    const scores = {};
    
    // Calculate scores for each category
    for (const [key, category] of Object.entries(categories)) {
        let score = 0;
        
        // Check keywords (weighted)
        category.keywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
            const matches = (lowerInput.match(regex) || []).length;
            score += matches * 2;
        });
        
        // Check phrases (higher weight)
        category.phrases.forEach(phrase => {
            if (lowerInput.includes(phrase)) {
                score += 5;
            }
        });
        
        scores[key] = score;
    }
    
    // Find the highest scoring category
    let topCategory = 'productivity'; // default
    let maxScore = 0;
    
    for (const [key, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            topCategory = key;
        }
    }
    
    // Generate explanation
    const explanation = generateExplanation(topCategory, input, scores);
    
    return {
        category: topCategory,
        scores: scores,
        explanation: explanation
    };
}

function generateExplanation(category, input, scores) {
    const cat = categories[category];
    const matchedKeywords = [];
    
    const lowerInput = input.toLowerCase();
    cat.keywords.forEach(keyword => {
        if (lowerInput.includes(keyword)) {
            matchedKeywords.push(keyword);
        }
    });
    
    const keywordList = matchedKeywords.slice(0, 3).map(k => `"${k}"`).join(', ');
    
    return `This requirement was classified as **${cat.name}** based on the presence of key indicators like ${keywordList}. The language and structure suggest a focus on ${category}-related tasks.`;
}

// Prompt Generator - Category-specific templates
function generatePrompt(input, categoryKey) {
    const templates = {
        learning: generateLearningPrompt,
        coding: generateCodingPrompt,
        maintenance: generateMaintenancePrompt,
        content: generateContentPrompt,
        research: generateResearchPrompt,
        career: generateCareerPrompt,
        productivity: generateProductivityPrompt
    };
    
    const generator = templates[categoryKey] || generateGenericPrompt;
    return generator(input);
}

function generateLearningPrompt(input) {
    return `**Learning Objective**: ${extractMainTopic(input)}

**Context**: You want to gain knowledge and understanding in this area.

**What You're Looking to Learn**:
${input}

**Desired Learning Approach**:
- Start with fundamental concepts and build up
- Provide clear explanations with examples
- Include practical applications and use cases
- Highlight best practices and common pitfalls
- Suggest resources or exercises for practice

**Learning Depth**: Comprehensive explanation that balances theory with practical application.

**Desired Outcome**: A thorough understanding that enables you to apply this knowledge effectively.`;
}

function generateCodingPrompt(input) {
    return `**Development Task**: ${extractMainTopic(input)}

**Requirement Description**:
${input}

**Technical Specifications**:
- Provide clean, well-structured code
- Follow best practices and coding standards
- Include comments for complex logic
- Consider error handling and edge cases
- Optimize for readability and maintainability

**Implementation Details**:
- Break down the solution into logical components
- Explain key design decisions
- Include usage examples or test cases
- Highlight any dependencies or setup requirements

**Code Quality**: Production-ready code with clear documentation.

**Deliverable**: Complete, working implementation with explanations.`;
}

function generateMaintenancePrompt(input) {
    return `**Maintenance Planning Task**: ${extractMainTopic(input)}

**Requirement**:
${input}

**Planning Requirements**:
- Create a comprehensive maintenance schedule
- Identify key maintenance activities and priorities
- Define success metrics and checkpoints
- Consider resource requirements
- Account for potential risks and mitigation strategies

**Plan Structure**:
1. Scope and objectives
2. Timeline and milestones
3. Required resources
4. Step-by-step procedures
5. Quality assurance measures
6. Documentation and reporting

**Deliverable**: Detailed, actionable maintenance plan ready for implementation.`;
}

function generateContentPrompt(input) {
    return `**Content Creation Brief**: ${extractMainTopic(input)}

**Content Requirement**:
${input}

**Content Specifications**:
- Define target audience and tone
- Establish key messages and structure
- Ensure engaging and compelling narrative
- Include relevant examples or data points
- Optimize for readability and impact

**Content Structure**:
1. Attention-grabbing opening
2. Clear main points with supporting details
3. Engaging examples or stories
4. Strong conclusion with call-to-action (if applicable)

**Quality Standards**: Professional, polished content ready for publication.

**Deliverable**: Complete content piece that achieves the stated objective.`;
}

function generateResearchPrompt(input) {
    return `**Research Project**: ${extractMainTopic(input)}

**Research Question**:
${input}

**Research Requirements**:
- Comprehensive information gathering
- Analysis from multiple reliable sources
- Data-driven insights and findings
- Critical evaluation of information
- Clear synthesis and conclusions

**Research Scope**:
1. Background and context
2. Key findings and data points
3. Analysis and interpretation
4. Comparative perspectives (where applicable)
5. Conclusions and implications
6. Sources and citations

**Quality Standards**: Thorough, well-researched analysis with credible sources.

**Deliverable**: Comprehensive research summary with actionable insights.`;
}

function generateCareerPrompt(input) {
    return `**Career Development Task**: ${extractMainTopic(input)}

**Career Need**:
${input}

**Preparation Requirements**:
- Tailor approach to specific role/situation
- Highlight relevant skills and experience
- Demonstrate value and fit
- Prepare for common scenarios
- Build confidence through preparation

**Key Areas to Address**:
1. Understanding requirements and expectations
2. Showcasing relevant qualifications
3. Preparing strong examples and narratives
4. Anticipating questions or challenges
5. Professional presentation and communication

**Outcome Goal**: Well-prepared, confident approach to career advancement.

**Deliverable**: Comprehensive preparation materials and strategy.`;
}

function generateProductivityPrompt(input) {
    return `**Productivity Enhancement Task**: ${extractMainTopic(input)}

**Productivity Goal**:
${input}

**Optimization Requirements**:
- Identify current inefficiencies
- Propose practical solutions
- Create actionable systems
- Establish measurable metrics
- Ensure sustainable implementation

**Solution Framework**:
1. Current state analysis
2. Specific improvement strategies
3. Implementation steps
4. Tools and resources needed
5. Success metrics and tracking
6. Optimization and iteration plan

**Focus**: Practical, actionable solutions that deliver real results.

**Deliverable**: Complete productivity system ready for implementation.`;
}

function generateGenericPrompt(input) {
    return `**Task**: ${extractMainTopic(input)}

**Requirement**:
${input}

**Approach**:
- Provide comprehensive and actionable response
- Include relevant details and context
- Offer practical solutions or insights
- Consider multiple perspectives where applicable

**Deliverable**: High-quality output that addresses the requirement effectively.`;
}

function extractMainTopic(input) {
    const words = input.trim().split(' ');
    const topicLength = Math.min(8, words.length);
    let topic = words.slice(0, topicLength).join(' ');
    if (words.length > topicLength) topic += '...';
    return topic.charAt(0).toUpperCase() + topic.slice(1);
}

// Display results in the UI
function displayResults(result, prompt) {
    // Show results section
    resultsSection.classList.remove('hidden');
    
    // Display category badge
    const cat = categories[result.category];
    categoryDisplay.innerHTML = `
        <div class="category-badge ${cat.color}">
            <span>${cat.icon}</span>
            <span>${cat.name}</span>
        </div>
    `;
    
    // Display explanation
    explanationText.innerHTML = result.explanation;
    
    // Display generated prompt
    generatedPrompt.textContent = prompt;
    
    // Reset copy feedback
    copyFeedback.classList.add('hidden');
}

// Copy to clipboard functionality
function copyToClipboard() {
    const text = generatedPrompt.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        // Show feedback
        copyFeedback.classList.remove('hidden');
        copyBtn.textContent = '✓ Copied!';
        
        // Reset after 2 seconds
        setTimeout(() => {
            copyFeedback.classList.add('hidden');
            copyBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M7 2h10v10h-2V4H7V2z"/>
                    <path d="M3 6h10v10H3V6z"/>
                </svg>
                Copy to Clipboard
            `;
        }, 2000);
    }).catch(err => {
        alert('Failed to copy. Please try selecting and copying manually.');
        console.error('Copy failed:', err);
    });
}

// Load examples into the examples section
function loadExamples() {
    examples.forEach(example => {
        const cat = categories[example.category];
        const card = document.createElement('div');
        card.className = 'example-card';
        card.innerHTML = `
            <span class="example-category category-badge ${cat.color}">${cat.icon} ${cat.name}</span>
            <p class="example-requirement">"${example.requirement}"</p>
            <div class="example-prompt">${example.prompt}</div>
        `;
        
        // Click to load example
        card.addEventListener('click', () => {
            requirementInput.value = example.requirement;
            updateCharCount();
            requirementInput.scrollIntoView({ behavior: 'smooth' });
            requirementInput.focus();
        });
        
        examplesGrid.appendChild(card);
    });
}
