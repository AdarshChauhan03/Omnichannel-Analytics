// Assessment data
const assessmentData = {
  "title": "Omnichannel Marketing Analytics Maturity Assessment",
  "subtitle": "Evaluate your organization's readiness for unified customer experience analytics", 
  "description": "A comprehensive 48-point checklist to assess your omnichannel marketing analytics capabilities across data integration, technology stack, measurement frameworks, and organizational readiness.",
  "categories": [
    {
      "id": "data_foundation",
      "title": "Data Foundation & Integration", 
      "description": "Assess your ability to collect, integrate, and unify customer data across all touchpoints",
      "weight": 25,
      "questions": [
        {
          "id": "df_1",
          "text": "Do you have a unified Customer Data Platform (CDP) that consolidates data from all channels?",
          "category": "Data Infrastructure",
          "importance": "critical"
        },
        {
          "id": "df_2",
          "text": "Can you track individual customers across multiple devices and touchpoints?", 
          "category": "Customer Identity Resolution",
          "importance": "critical"
        },
        {
          "id": "df_3",
          "text": "Do you have real-time data synchronization across all marketing channels?",
          "category": "Data Infrastructure",
          "importance": "high"
        },
        {
          "id": "df_4", 
          "text": "Are your online and offline customer data sources integrated?",
          "category": "Data Integration",
          "importance": "critical"
        },
        {
          "id": "df_5",
          "text": "Do you have automated data quality monitoring and cleansing processes?",
          "category": "Data Quality",
          "importance": "high"
        },
        {
          "id": "df_6",
          "text": "Can you access historical customer interaction data across all channels?",
          "category": "Data Storage", 
          "importance": "medium"
        },
        {
          "id": "df_7",
          "text": "Do you have APIs connecting all major marketing platforms?",
          "category": "Technical Integration",
          "importance": "high"
        },
        {
          "id": "df_8",
          "text": "Is your customer data compliant with privacy regulations (GDPR, CCPA)?",
          "category": "Data Governance",
          "importance": "critical"
        },
        {
          "id": "df_9",
          "text": "Do you have a single source of truth for product information across channels?",
          "category": "Product Data Management",
          "importance": "high"
        },
        {
          "id": "df_10",
          "text": "Can you segment customers based on cross-channel behavior patterns?",
          "category": "Customer Segmentation",
          "importance": "high"
        }
      ]
    },
    {
      "id": "technology_stack",
      "title": "Technology Stack & Tools",
      "description": "Evaluate your marketing technology infrastructure and tool integrations", 
      "weight": 20,
      "questions": [
        {
          "id": "ts_1",
          "text": "Do you have marketing automation platforms integrated across all channels?",
          "category": "Marketing Automation",
          "importance": "high"
        },
        {
          "id": "ts_2",
          "text": "Is your CRM system connected to all customer touchpoints?",
          "category": "CRM Integration", 
          "importance": "critical"
        },
        {
          "id": "ts_3",
          "text": "Do you have advanced analytics and business intelligence tools deployed?",
          "category": "Analytics Platform",
          "importance": "high"
        },
        {
          "id": "ts_4",
          "text": "Can your systems handle real-time personalization across channels?",
          "category": "Personalization Engine",
          "importance": "high"
        },
        {
          "id": "ts_5",
          "text": "Do you have AI/ML capabilities for predictive customer analytics?",
          "category": "AI/ML Infrastructure",
          "importance": "medium"
        },
        {
          "id": "ts_6",
          "text": "Is your technology stack scalable for future growth?",
          "category": "Scalability",
          "importance": "high"
        },
        {
          "id": "ts_7", 
          "text": "Do you have robust attribution modeling tools?",
          "category": "Attribution Technology", 
          "importance": "high"
        },
        {
          "id": "ts_8",
          "text": "Can you execute cross-channel campaign orchestration automatically?",
          "category": "Campaign Management",
          "importance": "high"
        },
        {
          "id": "ts_9",
          "text": "Do you have customer journey visualization and mapping tools?",
          "category": "Journey Analytics",
          "importance": "medium"
        },
        {
          "id": "ts_10",
          "text": "Is your tech stack compatible with emerging channels and platforms?",
          "category": "Future-Proofing",
          "importance": "medium"
        }
      ]
    },
    {
      "id": "measurement_analytics",
      "title": "Measurement & Analytics Framework",
      "description": "Assess your capability to measure and optimize omnichannel performance",
      "weight": 25,
      "questions": [
        {
          "id": "ma_1", 
          "text": "Do you track Customer Lifetime Value (CLV) across all channels?",
          "category": "Customer Value Metrics",
          "importance": "critical"
        },
        {
          "id": "ma_2",
          "text": "Can you measure cross-channel conversion attribution accurately?",
          "category": "Attribution Analysis",
          "importance": "critical"
        },
        {
          "id": "ma_3",
          "text": "Do you monitor unified customer acquisition costs (CAC) across channels?",
          "category": "Cost Metrics",
          "importance": "high"
        },
        {
          "id": "ma_4",
          "text": "Can you measure incremental lift from omnichannel campaigns?",
          "category": "Campaign Effectiveness", 
          "importance": "high"
        },
        {
          "id": "ma_5",
          "text": "Do you track customer journey progression and drop-off points?",
          "category": "Journey Analytics",
          "importance": "high"
        },
        {
          "id": "ma_6",
          "text": "Can you measure engagement rates across all touchpoints?",
          "category": "Engagement Metrics",
          "importance": "high"
        },
        {
          "id": "ma_7",
          "text": "Do you have real-time dashboards for omnichannel performance?",
          "category": "Reporting Infrastructure",
          "importance": "medium"
        },
        {
          "id": "ma_8",
          "text": "Can you measure brand consistency across all customer interactions?",
          "category": "Brand Experience",
          "importance": "medium"
        },
        {
          "id": "ma_9",
          "text": "Do you track customer satisfaction scores by channel and overall?",
          "category": "Customer Experience",
          "importance": "high"
        },
        {
          "id": "ma_10",
          "text": "Can you perform cohort analysis across multiple channels?",
          "category": "Advanced Analytics",
          "importance": "medium" 
        },
        {
          "id": "ma_11",
          "text": "Do you measure the impact of channel interactions on overall ROI?",
          "category": "ROI Analysis", 
          "importance": "critical"
        },
        {
          "id": "ma_12",
          "text": "Can you identify and measure cross-selling and upselling opportunities?",
          "category": "Revenue Analytics",
          "importance": "high"
        }
      ]
    },
    {
      "id": "customer_experience",
      "title": "Customer Experience & Personalization",
      "description": "Evaluate your ability to deliver consistent, personalized experiences",
      "weight": 15,
      "questions": [
        {
          "id": "cx_1",
          "text": "Can customers seamlessly switch between channels without losing context?",
          "category": "Channel Continuity",
          "importance": "critical"
        },
        {
          "id": "cx_2",
          "text": "Do you deliver personalized content based on cross-channel behavior?",
          "category": "Personalization",
          "importance": "high"
        },
        {
          "id": "cx_3",
          "text": "Can you provide consistent product information across all channels?",
          "category": "Information Consistency",
          "importance": "high"
        },
        {
          "id": "cx_4",
          "text": "Do you have unified customer service across all touchpoints?",
          "category": "Service Integration",
          "importance": "high"
        },
        {
          "id": "cx_5",
          "text": "Can you trigger relevant messages based on cross-channel triggers?",
          "category": "Contextual Messaging",
          "importance": "medium"
        },
        {
          "id": "cx_6",
          "text": "Do you optimize timing of communications across different channels?",
          "category": "Communication Optimization",
          "importance": "medium"
        },
        {
          "id": "cx_7",
          "text": "Can customers access their complete interaction history across channels?",
          "category": "Customer Self-Service",
          "importance": "medium"
        },
        {
          "id": "cx_8",
          "text": "Do you maintain consistent branding and messaging across all touchpoints?",
          "category": "Brand Consistency",
          "importance": "high"
        }
      ]
    },
    {
      "id": "organizational_readiness",
      "title": "Organizational Readiness & Governance",
      "description": "Assess your team's capabilities and organizational structure for omnichannel success",
      "weight": 15,
      "questions": [
        {
          "id": "or_1",
          "text": "Do you have dedicated omnichannel strategy ownership and governance?",
          "category": "Leadership & Strategy",
          "importance": "critical"
        },
        {
          "id": "or_2",
          "text": "Are your marketing, sales, and service teams aligned on customer data?",
          "category": "Cross-functional Alignment",
          "importance": "high"
        },
        {
          "id": "or_3",
          "text": "Do you have standardized KPIs across all channels and teams?",
          "category": "Performance Management",
          "importance": "high"
        },
        {
          "id": "or_4",
          "text": "Is there clear data governance and ownership across the organization?",
          "category": "Data Governance",
          "importance": "high"
        },
        {
          "id": "or_5",
          "text": "Do you have sufficient analytics talent and expertise in-house?",
          "category": "Talent & Skills",
          "importance": "medium"
        },
        {
          "id": "or_6",
          "text": "Are channel managers incentivized for overall customer value vs. channel performance?",
          "category": "Incentive Alignment",
          "importance": "high"
        },
        {
          "id": "or_7",
          "text": "Do you have regular cross-channel strategy and performance reviews?",
          "category": "Operational Processes",
          "importance": "medium"
        },
        {
          "id": "or_8",
          "text": "Is customer experience a shared responsibility across departments?",
          "category": "Cultural Alignment",
          "importance": "high"
        }
      ]
    }
  ],
  "scoring": {
    "levels": [
      {
        "name": "Foundation Stage",
        "range": [0, 30],
        "description": "You're in the early stages of omnichannel development. Focus on basic data integration and establishing cross-channel measurement frameworks.",
        "recommendations": [
          "Implement a Customer Data Platform (CDP) to unify customer data",
          "Establish basic cross-channel tracking and attribution", 
          "Create unified customer segments across all channels",
          "Align teams around shared customer experience goals"
        ],
        "priority_areas": ["Data Integration", "Basic Analytics", "Team Alignment"]
      },
      {
        "name": "Developing Stage",
        "range": [31, 50],
        "description": "You have some omnichannel capabilities in place but need to mature your measurement and personalization capabilities.",
        "recommendations": [
          "Enhance real-time personalization across channels",
          "Implement advanced attribution modeling",
          "Develop predictive customer analytics capabilities", 
          "Create unified customer journey mapping"
        ],
        "priority_areas": ["Advanced Analytics", "Personalization", "Journey Optimization"]
      },
      {
        "name": "Maturing Stage",
        "range": [51, 70],
        "description": "You have solid omnichannel foundations and are optimizing for advanced use cases and customer experience excellence.",
        "recommendations": [
          "Deploy AI-driven customer insights and automation",
          "Optimize cross-channel customer lifetime value",
          "Implement advanced customer experience measurement",
          "Scale personalization with machine learning"
        ],
        "priority_areas": ["AI/ML Implementation", "CLV Optimization", "Experience Analytics"]
      },
      {
        "name": "Advanced Stage",
        "range": [71, 100],
        "description": "You're operating at an advanced omnichannel maturity level. Focus on innovation, competitive advantage, and emerging technologies.",
        "recommendations": [
          "Explore emerging channels and touchpoints",
          "Implement next-generation customer experience technologies",
          "Lead industry innovation in omnichannel analytics",
          "Develop proprietary competitive advantages"
        ],
        "priority_areas": ["Innovation", "Competitive Advantage", "Thought Leadership"]
      }
    ]
  }
};

// Application state
let currentState = {
  userEmail: '',
  currentCategory: 0,
  answers: {},
  categoryScores: {},
  totalScore: 0,
  maturityLevel: null
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing application...');
  initializeEventListeners();
  generateAssessmentInterface();
});

function initializeEventListeners() {
  console.log('Initializing event listeners...');
  
  // Email capture form
  const emailForm = document.getElementById('email-capture-form');
  if (emailForm) {
    emailForm.addEventListener('submit', function(e) {
      console.log('Email form submitted');
      handleEmailCapture(e);
    });
  }
  
  // Category navigation
  document.querySelectorAll('.category-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      const categoryId = this.dataset.category;
      const categoryIndex = assessmentData.categories.findIndex(cat => cat.id === categoryId);
      if (categoryIndex !== -1) {
        navigateToCategory(categoryIndex);
      }
    });
  });
  
  // Assessment controls
  const prevBtn = document.getElementById('prev-category');
  const nextBtn = document.getElementById('next-category');
  const resultsBtn = document.getElementById('calculate-results');
  
  if (prevBtn) prevBtn.addEventListener('click', navigatePrevious);
  if (nextBtn) nextBtn.addEventListener('click', navigateNext);
  if (resultsBtn) resultsBtn.addEventListener('click', calculateAndShowResults);
  
  // Results page actions
  const downloadBtn = document.getElementById('download-report');
  const consultBtn = document.getElementById('schedule-consultation');
  const consultForm = document.getElementById('consultation-form');
  const shareBtn = document.getElementById('share-linkedin');
  const retakeBtn = document.getElementById('retake-assessment');
  
  if (downloadBtn) downloadBtn.addEventListener('click', downloadReport);
  if (consultBtn) consultBtn.addEventListener('click', showContactForm);
  if (consultForm) consultForm.addEventListener('submit', handleConsultationForm);
  if (shareBtn) shareBtn.addEventListener('click', shareOnLinkedIn);
  if (retakeBtn) retakeBtn.addEventListener('click', retakeAssessment);
  
  console.log('Event listeners initialized');
}

function handleEmailCapture(e) {
  e.preventDefault();
  console.log('Handling email capture...');
  
  const emailInput = document.getElementById('user-email');
  if (!emailInput) {
    console.error('Email input not found');
    return;
  }
  
  const email = emailInput.value.trim();
  console.log('Email entered:', email);
  
  if (!email || !isValidEmail(email)) {
    alert('Please enter a valid email address.');
    return;
  }
  
  currentState.userEmail = email;
  console.log('Email saved to state:', currentState.userEmail);
  
  showPage('assessment');
  updateProgressDisplay();
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function generateAssessmentInterface() {
  console.log('Generating assessment interface...');
  const categoriesContainer = document.getElementById('assessment-categories');
  
  if (!categoriesContainer) {
    console.error('Categories container not found');
    return;
  }
  
  assessmentData.categories.forEach((category, index) => {
    const categorySection = document.createElement('div');
    categorySection.className = `category-section ${index === 0 ? 'active' : ''}`;
    categorySection.id = `category-${category.id}`;
    
    categorySection.innerHTML = `
      <div class="category-header">
        <h2 class="category-title">${category.title}</h2>
        <p class="category-description">${category.description}</p>
      </div>
      <div class="questions-list">
        ${category.questions.map(question => `
          <div class="question-item">
            <input type="checkbox" 
                   id="${question.id}" 
                   class="question-checkbox" 
                   data-question-id="${question.id}">
            <div>
              <label for="${question.id}" class="question-text">${question.text}</label>
              <div class="question-meta">Category: ${question.category} | Importance: ${question.importance}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    
    categoriesContainer.appendChild(categorySection);
  });
  
  // Add event listeners to checkboxes
  document.querySelectorAll('.question-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
      const questionId = this.dataset.questionId;
      handleQuestionChange(questionId);
    });
  });
  
  console.log('Assessment interface generated');
}

function handleQuestionChange(questionId) {
  const checkbox = document.getElementById(questionId);
  currentState.answers[questionId] = checkbox.checked;
  console.log('Question changed:', questionId, checkbox.checked);
  updateCategoryProgress();
  updateNavigationControls();
}

function navigateToCategory(index) {
  if (index < 0 || index >= assessmentData.categories.length) return;
  
  console.log('Navigating to category:', index);
  
  // Hide all category sections
  document.querySelectorAll('.category-section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Show target category
  const targetCategory = assessmentData.categories[index];
  const targetElement = document.getElementById(`category-${targetCategory.id}`);
  if (targetElement) {
    targetElement.classList.add('active');
  }
  
  // Update category tabs
  document.querySelectorAll('.category-tab').forEach((tab, i) => {
    tab.classList.remove('active');
    if (i === index) {
      tab.classList.add('active');
    }
    if (i < index) {
      tab.classList.add('completed');
    } else {
      tab.classList.remove('completed');
    }
  });
  
  currentState.currentCategory = index;
  updateProgressDisplay();
  updateNavigationControls();
}

function navigatePrevious() {
  if (currentState.currentCategory > 0) {
    navigateToCategory(currentState.currentCategory - 1);
  }
}

function navigateNext() {
  if (currentState.currentCategory < assessmentData.categories.length - 1) {
    navigateToCategory(currentState.currentCategory + 1);
  }
}

function updateProgressDisplay() {
  const currentCategory = assessmentData.categories[currentState.currentCategory];
  const progressText = `${currentState.currentCategory + 1} of ${assessmentData.categories.length} categories`;
  const progressPercentage = ((currentState.currentCategory + 1) / assessmentData.categories.length) * 100;
  
  const categoryElement = document.getElementById('current-category');
  const counterElement = document.getElementById('progress-counter');
  const fillElement = document.getElementById('progress-fill');
  
  if (categoryElement) categoryElement.textContent = currentCategory.title;
  if (counterElement) counterElement.textContent = progressText;
  if (fillElement) fillElement.style.width = `${progressPercentage}%`;
}

function updateCategoryProgress() {
  const currentCategory = assessmentData.categories[currentState.currentCategory];
  const categoryAnswers = currentCategory.questions.filter(q => currentState.answers[q.id]).length;
  
  // Update tab to show completion status
  const currentTab = document.querySelector(`[data-category="${currentCategory.id}"]`);
  if (currentTab) {
    if (categoryAnswers === currentCategory.questions.length) {
      currentTab.classList.add('completed');
    } else {
      currentTab.classList.remove('completed');
    }
  }
}

function updateNavigationControls() {
  const prevBtn = document.getElementById('prev-category');
  const nextBtn = document.getElementById('next-category');
  const resultsBtn = document.getElementById('calculate-results');
  
  // Previous button
  if (prevBtn) {
    prevBtn.disabled = currentState.currentCategory === 0;
  }
  
  // Next/Results button
  const isLastCategory = currentState.currentCategory === assessmentData.categories.length - 1;
  
  if (isLastCategory) {
    if (nextBtn) nextBtn.style.display = 'none';
    if (resultsBtn) resultsBtn.style.display = 'inline-flex';
  } else {
    if (nextBtn) nextBtn.style.display = 'inline-flex';
    if (resultsBtn) resultsBtn.style.display = 'none';
  }
}

function calculateAndShowResults() {
  console.log('Calculating results...');
  showLoadingOverlay();
  
  // Simulate processing time
  setTimeout(() => {
    calculateScores();
    displayResults();
    hideLoadingOverlay();
    showPage('results');
  }, 2000);
}

function calculateScores() {
  let totalWeightedScore = 0;
  
  // Calculate category scores
  assessmentData.categories.forEach(category => {
    const categoryAnswers = category.questions.filter(q => currentState.answers[q.id]).length;
    const categoryScore = (categoryAnswers / category.questions.length) * 100;
    const weightedScore = (categoryScore * category.weight) / 100;
    
    currentState.categoryScores[category.id] = {
      score: categoryScore,
      answeredCount: categoryAnswers,
      totalCount: category.questions.length,
      weightedScore: weightedScore
    };
    
    totalWeightedScore += weightedScore;
  });
  
  // Calculate total score as percentage
  currentState.totalScore = Math.round(totalWeightedScore);
  
  // Determine maturity level
  currentState.maturityLevel = assessmentData.scoring.levels.find(level => {
    return currentState.totalScore >= level.range[0] && currentState.totalScore <= level.range[1];
  });
  
  console.log('Scores calculated:', currentState);
}

function displayResults() {
  console.log('Displaying results...');
  
  // Display total score
  const scoreElement = document.getElementById('total-score');
  if (scoreElement) {
    scoreElement.textContent = currentState.totalScore;
  }
  
  // Update score circle styling
  const scoreCircle = document.querySelector('.score-circle');
  if (scoreCircle && currentState.maturityLevel) {
    const levelClass = currentState.maturityLevel.name.toLowerCase().replace(' stage', '').replace(' ', '-');
    scoreCircle.className = `score-circle ${levelClass}`;
  }
  
  // Display maturity level info
  if (currentState.maturityLevel) {
    const stageElement = document.getElementById('maturity-stage');
    const descElement = document.getElementById('maturity-description');
    
    if (stageElement) stageElement.textContent = currentState.maturityLevel.name;
    if (descElement) descElement.textContent = currentState.maturityLevel.description;
    
    // Display recommendations
    const recommendationsList = document.getElementById('recommendations-list');
    if (recommendationsList) {
      recommendationsList.innerHTML = currentState.maturityLevel.recommendations.map(rec => `
        <div class="recommendation-item">
          <div class="recommendation-icon">✓</div>
          <div class="recommendation-text">${rec}</div>
        </div>
      `).join('');
    }
    
    // Display priority areas
    const priorityAreasList = document.getElementById('priority-areas-list');
    if (priorityAreasList) {
      priorityAreasList.innerHTML = currentState.maturityLevel.priority_areas.map(area => `
        <span class="priority-tag">${area}</span>
      `).join('');
    }
  }
  
  // Create breakdown chart
  createBreakdownChart();
}

function createBreakdownChart() {
  const canvas = document.getElementById('breakdown-chart');
  if (!canvas || !window.Chart) {
    console.error('Chart canvas or Chart.js not available');
    return;
  }
  
  const ctx = canvas.getContext('2d');
  
  const categoryLabels = assessmentData.categories.map(cat => cat.title);
  const categoryScores = assessmentData.categories.map(cat => 
    currentState.categoryScores[cat.id].score
  );
  
  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: categoryLabels,
      datasets: [{
        label: 'Your Score',
        data: categoryScores,
        borderColor: '#1FB8CD',
        backgroundColor: 'rgba(31, 184, 205, 0.2)',
        pointBackgroundColor: '#1FB8CD',
        pointBorderColor: '#1FB8CD',
        pointRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 20
          }
        }
      },
      plugins: {
        legend: {
          display: false
        }
      }
    }
  });
}

function downloadReport() {
  alert(`Thank you! Your detailed omnichannel analytics maturity report will be sent to ${currentState.userEmail} shortly.`);
}

function showContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.style.display = contactForm.style.display === 'none' ? 'block' : 'none';
  }
}

function handleConsultationForm(e) {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('contact-name').value,
    company: document.getElementById('contact-company').value,
    phone: document.getElementById('contact-phone').value,
    message: document.getElementById('contact-message').value,
    email: currentState.userEmail,
    score: currentState.totalScore,
    level: currentState.maturityLevel ? currentState.maturityLevel.name : 'Unknown'
  };
  
  alert(`Thank you, ${formData.name}! A Grazitti Interactive consultant will contact you within 24 hours to discuss your omnichannel analytics journey.`);
  
  // Hide contact form
  const contactFormDiv = document.getElementById('contact-form');
  if (contactFormDiv) {
    contactFormDiv.style.display = 'none';
  }
}

function shareOnLinkedIn() {
  const shareText = `I just completed the Omnichannel Marketing Analytics Maturity Assessment by @Grazitti Interactive and scored ${currentState.totalScore}/100 (${currentState.maturityLevel ? currentState.maturityLevel.name : 'Unknown'}). Discover your score!`;
  const shareUrl = window.location.href;
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;
  
  window.open(linkedInUrl, '_blank', 'width=600,height=400');
}

function retakeAssessment() {
  // Reset state
  currentState = {
    userEmail: '',
    currentCategory: 0,
    answers: {},
    categoryScores: {},
    totalScore: 0,
    maturityLevel: null
  };
  
  // Reset form
  const emailInput = document.getElementById('user-email');
  if (emailInput) {
    emailInput.value = '';
  }
  
  // Reset all checkboxes
  document.querySelectorAll('.question-checkbox').forEach(checkbox => {
    checkbox.checked = false;
  });
  
  // Reset navigation
  navigateToCategory(0);
  
  // Show landing page
  showPage('landing');
}

function showPage(pageName) {
  console.log('Showing page:', pageName);
  
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.remove('active');
  });
  
  const targetPage = document.getElementById(`${pageName}-page`);
  if (targetPage) {
    targetPage.classList.add('active');
    console.log('Page shown successfully:', pageName);
  } else {
    console.error('Page not found:', pageName);
  }
}

function showLoadingOverlay() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.classList.add('active');
  }
}

function hideLoadingOverlay() {
  const overlay = document.getElementById('loading-overlay');
  if (overlay) {
    overlay.classList.remove('active');
  }
}