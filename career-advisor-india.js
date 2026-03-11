// CareerCompass.AI - India Edition
// Advanced AI-Powered Career Discovery Platform

class CareerCompassIndia {
    constructor() {
        this.currentQuestionIndex = 0;
        this.userProfile = this.initializeProfile();
        this.questions = [];
        this.currentStage = 'foundation';
        this.stages = ['foundation', 'personality', 'skills', 'aspirations'];
        this.careerDatabase = this.initializeIndianCareers();
        this.archetypes = this.initializeArchetypes();
        this.badges = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSavedProgress();
        this.generateQuestions();
        this.createPreviewChart();
        console.log('🚀 CareerCompass.AI India Edition loaded!');
    }

    createPreviewChart() {
        const canvas = document.getElementById('preview-chart');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Realistic', 'Investigative', 'Artistic', 'Social', 'Enterprising', 'Conventional'],
                datasets: [{
                    label: 'Sample Profile',
                    data: [65, 78, 45, 82, 58, 70],
                    backgroundColor: 'rgba(66, 153, 225, 0.1)',
                    borderColor: '#4299e1',
                    borderWidth: 2,
                    pointBackgroundColor: '#4299e1',
                    pointBorderColor: '#ffffff',
                    pointHoverBackgroundColor: '#2b6cb0',
                    pointHoverBorderColor: '#4299e1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            display: false
                        },
                        grid: {
                            color: '#e2e8f0'
                        },
                        angleLines: {
                            color: '#e2e8f0'
                        },
                        pointLabels: {
                            color: '#4a5568',
                            font: {
                                size: 10,
                                family: "'Inter', sans-serif"
                            }
                        }
                    }
                }
            }
        });
    }

    initializeProfile() {
        return {
            // Demographics
            age: null,
            educationLevel: null,
            currentClass: null,
            board: null, // CBSE, ICSE, State
            stream: null, // Science, Commerce, Arts
            
            // Academic Background
            academicPerformance: null,
            subjects: {
                mathematics: null,
                science: null,
                languages: null,
                socialSciences: null,
                computers: null
            },
            competitiveExams: [],
            
            // Personality & Interests
            personalityTraits: {},
            riasecScore: {},
            interests: [],
            hobbies: [],
            weekendActivities: [],
            
            // Skills
            technicalSkills: [],
            creativeSkills: [],
            softSkills: [],
            digitalLiteracy: null,
            languages: [],
            
            // Constraints & Resources
            financialSituation: null,
            locationtype: null,
            familySupport: null,
            studyPreference: null, // Online, Offline, Hybrid
            
            // Career Aspirations
            careerType: null, // Government, Corporate, Startup, Freelance, Business
            incomeExpectation: null,
            workLifeBalance: null,
            riskTolerance: null,
            geographicMobility: null,
            higherEducationPlans: null,
            
            // Calculated Scores
            archetype: null,
            archetypeScore: {},
            readinessScore: 0
        };
    }

    initializeArchetypes() {
        return {
            analytical_builder: {
                name: 'The Analytical Builder',
                icon: '🔬',
                emoji: '🏗️',
                description: 'You combine logical problem-solving with a passion for creating tangible solutions. You excel at breaking down complex systems and building innovative solutions.',
                traits: ['Logical', 'Systematic', 'Innovation-driven', 'Detail-oriented'],
                careers: ['software_engineer', 'data_scientist', 'research_scientist', 'architect'],
                color: '#3b82f6'
            },
            creative_innovator: {
                name: 'The Creative Innovator',
                icon: '🎨',
                emoji: '💡',
                description: 'You bring fresh perspectives and creative solutions to every challenge. Your imagination and artistic sensibility set you apart.',
                traits: ['Imaginative', 'Original', 'Expressive', 'Visionary'],
                careers: ['product_designer', 'content_creator', 'marketing_manager', 'ux_designer'],
                color: '#8b5cf6'
            },
            people_champion: {
                name: 'The People Champion',
                icon: '❤️',
                emoji: '🤝',
                description: 'You thrive on helping others and building meaningful connections. Your empathy and communication skills inspire those around you.',
                traits: ['Empathetic', 'Communicative', 'Supportive', 'Inspirational'],
                careers: ['counselor', 'hr_manager', 'teacher', 'social_worker'],
                color: '#ef4444'
            },
            strategic_leader: {
                name: 'The Strategic Leader',
                icon: '👑',
                emoji: '🎯',
                description: 'You see the big picture and excel at guiding teams toward ambitious goals. Leadership and strategy are your natural strengths.',
                traits: ['Visionary', 'Decisive', 'Strategic', 'Influential'],
                careers: ['product_manager', 'entrepreneur', 'consultant', 'business_analyst'],
                color: '#f59e0b'
            },
            methodical_specialist: {
                name: 'The Methodical Specialist',
                icon: '📊',
                emoji: '⚡',
                description: 'You excel in structured environments where precision and expertise matter. Your attention to detail and systematic approach ensure excellence.',
                traits: ['Precise', 'Reliable', 'Expert-focused', 'Organized'],
                careers: ['accountant', 'financial_analyst', 'operations_manager', 'quality_analyst'],
                color: '#10b981'
            },
            research_explorer: {
                name: 'The Research Explorer',
                icon: '🔍',
                emoji: '🌟',
                description: 'You are driven by curiosity and the pursuit of knowledge. Discovery and deep understanding fuel your passion.',
                traits: ['Curious', 'Analytical', 'Patient', 'Thorough'],
                careers: ['research_scientist', 'data_analyst', 'professor', 'lab_technician'],
                color: '#06b6d4'
            }
        };
    }

    generateQuestions() {
        this.questions = [
            // Foundation Stage (Indian Context)
            {
                id: 'age_group',
                stage: 'foundation',
                title: 'Where are you in your education journey?',
                subtitle: 'Help us understand your current stage',
                type: 'card-select',
                options: [
                    { value: 'class_8_10', text: 'Class 8-10', icon: '📚', desc: 'Exploring career options' },
                    { value: 'class_11_12', text: 'Class 11-12', icon: '🎓', desc: 'Choosing stream/preparation' },
                    { value: 'undergraduate', text: 'Undergraduate', icon: '🏛️', desc: 'College student' },
                    { value: 'postgraduate', text: 'Postgraduate', icon: '📖', desc: 'Masters/PhD' },
                    { value: 'working', text: 'Working Professional', icon: '💼', desc: 'Career transition' },
                    { value: 'gap_year', text: 'Gap Year/Exploring', icon: '🌍', desc: 'Taking time to decide' }
                ]
            },
            {
                id: 'education_board',
                stage: 'foundation',
                title: 'Which education board are you from?',
                subtitle: 'This helps us understand your academic background',
                type: 'select',
                options: [
                    { value: 'cbse', text: '🏫  CBSE (Central Board of Secondary Education)' },
                    { value: 'icse', text: '📘 ICSE/ISC (Indian Certificate of Secondary Education)' },
                    { value: 'state_board', text: '🏛️ State Board' },
                    { value: 'ib', text: '🌍 IB (International Baccalaureate)' },
                    { value: 'igcse', text: '🌏 IGCSE/Cambridge' },
                    { value: 'nios', text: '📚 NIOS (National Institute of Open Schooling)' },
                    { value: 'other', text: '📝 Other' }
                ],
                conditional: (profile) => ['class_8_10', 'class_11_12'].includes(profile.age_group)
            },
            {
                id: 'stream_choice',
                stage: 'foundation',
                title: 'Which stream are you in (or planning to choose)?',
                subtitle: 'Your academic stream',
                type: 'card-select',
                options: [
                    { value: 'science_pcm', text: 'Science (PCM)', icon: '🔬', desc: 'Physics, Chemistry, Maths' },
                    { value: 'science_pcb', text: 'Science (PCB)', icon: '🧬', desc: 'Physics, Chemistry, Biology' },
                    { value: 'science_pcmb', text: 'Science (PCMB)', icon: '🌟', desc: 'All four subjects' },
                    { value: 'commerce', text: 'Commerce', icon: '💰', desc: 'Accounts, Economics, Business' },
                    { value: 'humanities', text: 'Humanities/Arts', icon: '📖', desc: 'History, Political Science, etc.' },
                    { value: 'undecided', text: 'Not decided yet', icon: '🤔', desc: 'Still exploring' }
                ],
                conditional: (profile) => ['class_8_10', 'class_11_12'].includes(profile.age_group)
            },
            {
                id: 'academic_performance',
                stage: 'foundation',
                title: 'How would you describe your academic performance?',
                subtitle: 'Be honest - this helps us recommend realistic paths',
                type: 'select',
                options: [
                    { value: 'excellent', text: '🏆 Excellent (90%+ / Top 10%)' },
                    { value: 'very_good', text: '⭐ Very Good (75-90% / Top 25%)' },
                    { value: 'good', text: '✨ Good (60-75% / Above average)' },
                    { value: 'average', text: '📊 Average (50-60%)' },
                    { value: 'need_improvement', text: '📈 Working to improve (Below 50%)' }
                ]
            },
            {
                id: 'subject_strength',
                stage: 'foundation',
                title: 'Which subjects do you enjoy and excel at?',
                subtitle: 'Select all that apply',
                type: 'multi-card',
                maxSelections: 5,
                options: [
                    { value: 'mathematics', text: 'Mathematics', icon: '🔢' },
                    { value: 'physics', text: 'Physics', icon: '⚡' },
                    { value: 'chemistry', text: 'Chemistry', icon: '🧪' },
                    { value: 'biology', text: 'Biology', icon: '🧬' },
                    { value: 'computer_science', text: 'Computer Science', icon: '💻' },
                    { value: 'english', text: 'English', icon: '📝' },
                    { value: 'social_sciences', text: 'Social Sciences', icon: '🌍' },
                    { value: 'economics', text: 'Economics', icon: '📈' },
                    { value: 'accounts', text: 'Accountancy', icon: '💰' },
                    { value: 'arts', text: 'Arts/Design', icon: '🎨' }
                ]
            },
            {
                id: 'competitive_exams',
                stage: 'foundation',
                title: 'Are you preparing for or interested in any competitive exams?',
                subtitle: 'Select all that apply',
                type: 'multi-select',
                options: [
                    { value: 'jee', text: '🎯 JEE (Engineering)' },
                    { value: 'neet', text: '⚕️ NEET (Medical)' },
                    { value: 'cat', text: '📊 CAT (MBA)' },
                    { value: 'upsc', text: '🏛️ UPSC (Civil Services)' },
                    { value: 'gate', text: '🔬 GATE (Engineering/Science)' },
                    { value: 'clat', text: '⚖️ CLAT (Law)' },
                    { value: 'nda', text: '⭐ NDA (Defense)' },
                    { value: 'ssc_cgl', text: '💼 SSC CGL (Government jobs)' },
                    { value: 'banking', text: '🏦 Banking Exams (IBPS/SBI)' },
                    { value: 'design', text: '🎨 Design Entrance (NIFT/NID)' },
                    { value: 'none', text: '📚 None currently' }
                ]
            },
            {
                id: 'weekend_activity',
                stage: 'personality',
                title: 'What would you prefer to do on a free weekend?',
                subtitle: 'Choose what sounds most appealing',
                type: 'card-select',
                options: [
                    { value: 'build_create', text: 'Build or create something', icon: '🛠️', desc: 'DIY projects, coding, making' },
                    { value: 'solve_puzzles', text: 'Solve puzzles or brain teasers', icon: '🧩', desc: 'Logic games, chess, sudoku' },
                    { value: 'create_art', text: 'Create art or content', icon: '🎨', desc: 'Drawing, writing, music' },
                    { value: 'help_others', text: 'Help or teach others', icon: '🤝', desc: 'Volunteering, tutoring' },
                    { value: 'start_business', text: 'Work on a business idea', icon: '🚀', desc: 'Entrepreneurial projects' },
                    { value: 'learn_explore', text: 'Learn something new', icon: '📚', desc: 'Reading, courses, exploration' }
                ]
            },
            {
                id: 'work_environment',
                stage: 'personality',
                title: 'Which work environment excites you most?',
                subtitle: 'Imagine your ideal work setting',
                type: 'card-select',
                options: [
                    { value: 'tech_office', text: 'Modern Tech Office', icon: '💻', desc: 'Startups, IT companies' },
                    { value: 'hospital_clinic', text: 'Hospital/Clinic', icon: '⚕️', desc: 'Healthcare settings' },
                    { value: 'creative_studio', text: 'Creative Studio', icon: '🎬', desc: 'Design, media, production' },
                    { value: 'corporate_office', text: 'Corporate Office', icon: '🏢', desc: 'Banks, MNCs, firms' },
                    { value: 'field_outdoor', text: 'Field/Outdoor', icon: '🌳', desc: 'Travel, on-site work' },
                    { value: 'home_remote', text: 'Work from Home', icon: '🏠', desc: 'Remote/freelance' }
                ]
            },
            {
                id: 'personality_scenario',
                stage: 'personality',
                title: 'In a group project, you naturally tend to...',
                subtitle: 'Pick what feels most natural to you',
                type: 'select',
                options: [
                    { value: 'leader', text: '👑 Take the lead and organize everyone' },
                    { value: 'researcher', text: '🔍 Research and gather information' },
                    { value: 'creative', text: '💡 Come up with creative ideas' },
                    { value: 'executor', text: '⚡ Execute and get things done' },
                    { value: 'collaborator', text: '🤝 Help others and keep team harmony' },
                    { value: 'analyzer', text: '📊 Analyze and plan the details' }
                ]
            },
            {
                id: 'risk_preference',
                stage: 'personality',
                title: 'How do you feel about career uncertainty and risk?',
                subtitle: 'There\'s no right answer - be honest',
                type: 'select',
                options: [
                    { value: 'risk_averse', text: '🛡️ I prefer stable, predictable career paths (Govt. jobs, established companies)' },
                    { value: 'cautious', text: '⚖️ I like some stability but open to calculated risks' },
                    { value: 'moderate', text: '🎲 I\'m comfortable with moderate uncertainty for better growth' },
                    { value: 'adventurous', text: '🚀 I\'m excited by high-risk, high-reward opportunities (Startups, entrepreneurship)' }
                ]
            },
            {
                id: 'technical_comfort',
                stage: 'skills',
                title: 'How comfortable are you with technology and computers?',
                subtitle: 'Rate your current level',
                type: 'card-select',
                options: [
                    { value: 'expert', text: 'Expert', icon: '⭐', desc: 'Can code, hack, build apps' },
                    { value: 'advanced', text: 'Advanced', icon: '🚀', desc: 'Very comfortable, quick learner' },
                    { value: 'intermediate', text: 'Intermediate', icon: '💻', desc: 'Can use most tools well' },
                    { value: 'basic', text: 'Basic', icon: '📱', desc: 'Can handle basics' },
                    { value: 'beginner', text: 'Beginner', icon: '🆕', desc: 'Still learning' }
                ]
            },
            {
                id: 'existing_skills',
                stage: 'skills',
                title: 'What skills do you already have?',
                subtitle: 'Select all that apply - even beginner level counts',
                type: 'multi-card',
                maxSelections: 8,
                options: [
                    { value: 'programming', text: 'Programming', icon: '💻' },
                    { value: 'design', text: 'Graphic Design', icon: '🎨' },
                    { value: 'writing', text: 'Writing/Content', icon: '✍️' },
                    { value: 'video_editing', text: 'Video Editing', icon: '🎬' },
                    { value: 'public_speaking', text: 'Public Speaking', icon: '🎤' },
                    { value: 'data_analysis', text: 'Data Analysis', icon: '📊' },
                    { value: 'languages', text: 'Multiple Languages', icon: '🌐' },
                    { value: 'music', text: 'Music/Arts', icon: '🎵' },
                    { value: 'sports', text: 'Sports/Fitness', icon: '⚽' },
                    { value: 'entrepreneurship', text: 'Business/Sales', icon: '💼' }
                ]
            },
            {
                id: 'learning_style',
                stage: 'skills',
                title: 'How do you learn best?',
                subtitle: 'Choose your preferred method',
                type: 'select',
                options: [
                    { value: 'self_learning', text: '📚 Self-learning (Books, online courses, YouTube)' },
                    { value: 'classroom', text: '🏫 Traditional classroom with teachers' },
                    { value: 'hands_on', text: '🔨 Learning by doing and practice' },
                    { value: 'peer_learning', text: '👥 Learning with peers and groups' },
                    { value: 'mentorship', text: '🎯 One-on-one mentorship' }
                ]
            },
            {
                id: 'financial_constraints',
                stage: 'aspirations',
                title: 'What is your family\'s financial situation for education?',
                subtitle: 'This helps us suggest scholarships and affordable paths',
                type: 'select',
                options: [
                    { value: 'need_scholarship', text: '🎓 Need full scholarship/free education' },
                    { value: 'limited_budget', text: '💰 Limited budget (₹50k-2L per year)' },
                    { value: 'moderate_budget', text: '💵 Moderate budget (₹2L-5L per year)' },
                    { value: 'comfortable', text: '💳 Comfortable (₹5L-15L per year)' },
                    { value: 'no_constraint', text: '💎 No financial constraints' }
                ]
            },
            {
                id: 'career_type_preference',
                stage: 'aspirations',
                title: 'What type of career appeals to you most?',
                subtitle: 'Think about your long-term goals',
                type: 'card-select',
                options: [
                    { value: 'government', text: 'Government Job', icon: '🏛️', desc: 'Stability, security, pension' },
                    { value: 'corporate', text: 'Corporate/MNC', icon: '🏢', desc: 'Structure, growth, benefits' },
                    { value: 'startup', text: 'Startup/Tech', icon: '🚀', desc: 'Innovation, fast-paced' },
                    { value: 'entrepreneur', text: 'Entrepreneurship', icon: '💡', desc: 'Build own business' },
                    { value: 'freelance', text: 'Freelancing', icon: '💼', desc: 'Independence, flexibility' },
                    { value: 'creative', text: 'Creative Field', icon: '🎨', desc: 'Art, media, content' }
                ]
            },
            {
                id: 'salary_expectation',
                stage: 'aspirations',
                title: 'What salary do you aim for in 5 years?',
                subtitle: 'Monthly in-hand salary expectation',
                type: 'select',
                options: [
                    { value: 'basic', text: '💵 ₹20k-40k/month (₹2.4-4.8 LPA)' },
                    { value: 'decent', text: '💰 ₹40k-70k/month (₹4.8-8.4 LPA)' },
                    { value: 'good', text: '💳 ₹70k-1.5L/month (₹8.4-18 LPA)' },
                    { value: 'high', text: '💎 ₹1.5L-3L/month (₹18-36 LPA)' },
                    { value: 'very_high', text: '🏆 ₹3L+/month (₹36+ LPA)' },
                    { value: 'not_priority', text: '🌟 Money is not my primary concern' }
                ]
            },
            {
                id: 'work_life_balance',
                stage: 'aspirations',
                title: 'How important is work-life balance to you?',
                subtitle: 'Consider your lifestyle priorities',
                type: 'select',
                options: [
                    { value: 'critical', text: '⚖️ Critical - Must have excellent balance' },
                    { value: 'very_important', text: '🌟 Very important - High priority' },
                    { value: 'important', text: '✨ Important - But flexible when needed' },
                    { value: 'moderate', text: '📊 Moderate - Career growth is priority' },
                    { value: 'low', text: '🚀 Low - Willing to work very hard for success' }
                ]
            },
            {
                id: 'higher_education',
                stage: 'aspirations',
                title: 'Are you planning higher education?',
                subtitle: 'Your post-graduation plans',
                type: 'card-select',
                options: [
                    { value: 'masters_india', text: 'Masters in India', icon: '🎓', desc: 'IITs, IIMs, universities' },
                    { value: 'masters_abroad', text: 'Masters Abroad', icon: '✈️', desc: 'US, UK, Europe, etc.' },
                    { value: 'phd_research', text: 'PhD/Research', icon: '🔬', desc: 'Academic career' },
                    { value: 'professional', text: 'Professional Course', icon: '📜', desc: 'CA, CFA, CMA, etc.' },
                    { value: 'job_first', text: 'Job first, maybe later', icon: '💼', desc: 'Work experience first' },
                    { value: 'no_plans', text: 'Not planning', icon: '🚫', desc: 'Bachelor\'s is enough' }
                ]
            },
            {
                id: 'geographic_preference',
                stage: 'aspirations',
                title: 'Where would you like to work?',
                subtitle: 'Geographic preferences',
                type: 'select',
                options: [
                    { value: 'hometown', text: '🏠 In my hometown/nearby' },
                    { value: 'metro_cities', text: '🌆 Metro cities (Mumbai, Delhi, Bangalore, etc.)' },
                    { value: 'tier2_cities', text: '🏙️ Tier 2 cities (Pune, Ahmedabad, etc.)' },
                    { value: 'anywhere_india', text: '🇮🇳 Anywhere in India' },
                    { value: 'abroad', text: '🌍 Abroad (Open to migration)' },
                    { value: 'remote', text: '💻 Remote (Location independent)' }
                ]
            }
        ];
    }

    setupEventListeners() {
        document.getElementById('start-discovery')?.addEventListener('click', () => this.startAssessment());
        document.getElementById('exit-assessment')?.addEventListener('click', () => this.exitToHome());
        document.getElementById('prev-btn')?.addEventListener('click', () => this.previousQuestion());
        document.getElementById('next-btn')?.addEventListener('click', () => this.nextQuestion());
        document.getElementById('view-results-btn')?.addEventListener('click', () => this.showDashboard());
        document.getElementById('parent-mode-btn')?.addEventListener('click', () => this.showParentMode());
        document.getElementById('close-parent-mode')?.addEventListener('click', () => this.closeParentMode());
        document.getElementById('download-report-btn')?.addEventListener('click', () => this.downloadReport());
        document.getElementById('restart-assessment')?.addEventListener('click', () => this.restartAssessment());
        document.getElementById('save-progress')?.addEventListener('click', () => this.saveProgress());
        document.getElementById('run-simulation-btn')?.addEventListener('click', () => this.runSimulation());
        
        // View tab switching
        document.querySelectorAll('.view-tab').forEach(tab => {
            tab.addEventListener('click', (e) => this.switchView(e.target.dataset.view));
        });
    }

    exitToHome() {
        if (confirm('Are you sure you want to exit? Your progress will be saved.')) {
            this.saveProgress();
            this.showScreen('landing-screen');
        }
    }

    startAssessment() {
        this.currentQuestionIndex = 0;
        this.showScreen('questionnaire-screen');
        this.displayQuestion();
        this.updateProgress();
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        if (!question) return;

        // Check if question should be shown based on conditional logic
        if (question.conditional && !question.conditional(this.userProfile)) {
            this.nextQuestion();
            return;
        }

        // Update stage indicator
        this.updateStageIndicator(question.stage);

        // Set question content
        document.getElementById('question-title').textContent = question.title;
        document.getElementById('question-subtitle').textContent = question.subtitle || '';

        // Render options based on type
        const optionsContainer = document.getElementById('question-options');
        optionsContainer.innerHTML = '';
        optionsContainer.className = `question-options type-${question.type}`;

        switch (question.type) {
            case 'card-select':
                this.renderCardOptions(question, optionsContainer);
                break;
            case 'multi-card':
                this.renderMultiCardOptions(question, optionsContainer);
                break;
            case 'select':
                this.renderSelectOptions(question, optionsContainer);
                break;
            case 'multi-select':
                this.renderMultiSelectOptions(question, optionsContainer);
                break;
        }

        // Update navigation
        document.getElementById('prev-btn').disabled = this.currentQuestionIndex === 0;
        this.updateNextButton();
    }

    renderCardOptions(question, container) {
        question.options.forEach(option => {
            const card = document.createElement('div');
            card.className = 'option-card';
            if (this.userProfile[question.id] === option.value) {
                card.classList.add('selected');
            }

            card.innerHTML = `
                <div class="card-icon">${option.icon}</div>
                <div class="card-content">
                    <div class="card-title">${option.text}</div>
                    ${option.desc ? `<div class="card-desc">${option.desc}</div>` : ''}
                </div>
                <div class="card-check"><i class="fas fa-check-circle"></i></div>
            `;

            card.addEventListener('click', () => {
                container.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                this.userProfile[question.id] = option.value;
                this.updateNextButton();
                this.saveProgress();
            });

            container.appendChild(card);
        });
    }

    renderMultiCardOptions(question, container) {
        const maxSelections = question.maxSelections || Infinity;
        const selected = this.userProfile[question.id] || [];

        question.options.forEach(option => {
            const card = document.createElement('div');
            card.className = 'option-card multi';
            if (selected.includes(option.value)) {
                card.classList.add('selected');
            }

            card.innerHTML = `
                <div class="card-icon">${option.icon}</div>
                <div class="card-content">
                    <div class="card-title">${option.text}</div>
                </div>
                <div class="card-check"><i class="fas fa-check-circle"></i></div>
            `;

            card.addEventListener('click', () => {
                const currentSelected = this.userProfile[question.id] || [];
                
                if (currentSelected.includes(option.value)) {
                    // Deselect
                    this.userProfile[question.id] = currentSelected.filter(v => v !== option.value);
                    card.classList.remove('selected');
                } else if (currentSelected.length < maxSelections) {
                    // Select
                    this.userProfile[question.id] = [...currentSelected, option.value];
                    card.classList.add('selected');
                }

                this.updateNextButton();
                this.saveProgress();
            });

            container.appendChild(card);
        });
    }

    renderSelectOptions(question, container) {
        question.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option-row';
            if (this.userProfile[question.id] === option.value) {
                optionDiv.classList.add('selected');
            }

            optionDiv.innerHTML = `
                <div class="option-text">${option.text}</div>
                <div class="option-radio"><i class="fas fa-circle"></i></div>
            `;

            optionDiv.addEventListener('click', () => {
                container.querySelectorAll('.option-row').forEach(o => o.classList.remove('selected'));
                optionDiv.classList.add('selected');
                this.userProfile[question.id] = option.value;
                this.updateNextButton();
                this.saveProgress();
            });

            container.appendChild(optionDiv);
        });
    }

    renderMultiSelectOptions(question, container) {
        const selected = this.userProfile[question.id] || [];

        question.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'option-row multi';
            if (selected.includes(option.value)) {
                optionDiv.classList.add('selected');
            }

            optionDiv.innerHTML = `
                <div class="option-text">${option.text}</div>
                <div class="option-checkbox">
                    <i class="fas ${selected.includes(option.value) ? 'fa-check-square' : 'fa-square'}"></i>
                </div>
            `;

            optionDiv.addEventListener('click', () => {
                const currentSelected = this.userProfile[question.id] || [];
                
                if (currentSelected.includes(option.value)) {
                    this.userProfile[question.id] = currentSelected.filter(v => v !== option.value);
                    optionDiv.classList.remove('selected');
                    optionDiv.querySelector('i').className = 'fas fa-square';
                } else {
                    this.userProfile[question.id] = [...currentSelected, option.value];
                    optionDiv.classList.add('selected');
                    optionDiv.querySelector('i').className = 'fas fa-check-square';
                }

                this.updateNextButton();
                this.saveProgress();
            });

            container.appendChild(optionDiv);
        });
    }

    updateStageIndicator(stage) {
        const stageNames = {
            foundation: { name: 'Foundation Building', emoji: '🏗️' },
            personality: { name: 'Personality Discovery', emoji: '🧭' },
            skills: { name: 'Skills Assessment', emoji: '⚡' },
            aspirations: { name: 'Career Aspirations', emoji: '🎯' }
        };

        const stageInfo = stageNames[stage] || stageNames.foundation;
        document.getElementById('stage-indicator').textContent = stageInfo.name;
        document.getElementById('stage-emoji').textContent = stageInfo.emoji;
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
        document.getElementById('question-counter').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
    }

    updateNextButton() {
        const question = this.questions[this.currentQuestionIndex];
        const hasAnswer = this.userProfile[question.id] !== null && 
                         this.userProfile[question.id] !== undefined &&
                         (Array.isArray(this.userProfile[question.id]) ? this.userProfile[question.id].length > 0 : true);
        
        document.getElementById('next-btn').disabled = !hasAnswer;
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
            this.updateProgress();
        }
    }

    async nextQuestion() {
        this.currentQuestionIndex++;

        if (this.currentQuestionIndex >= this.questions.length) {
            await this.completeAssessment();
        } else {
            this.displayQuestion();
            this.updateProgress();
        }
    }

    async completeAssessment() {
        // Show celebration
        this.showCelebration();

        // Switch to analysis screen
        setTimeout(() => {
            this.showScreen('analysis-screen');
            this.runAnalysis();
        }, 2000);
    }

    showCelebration() {
        const overlay = document.getElementById('celebration-overlay');
        overlay.classList.add('active');
        
        // Create confetti
        this.createConfetti();

        setTimeout(() => {
            overlay.classList.remove('active');
        }, 2000);
    }

    createConfetti() {
        const confettiContainer = document.querySelector('.confetti');
        confettiContainer.innerHTML = '';
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.backgroundColor = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7'][Math.floor(Math.random() * 5)];
            confettiContainer.appendChild(confetti);
        }
    }

    async runAnalysis() {
        const steps = ['step1', 'step2', 'step3', 'step4'];
        
        for (let i = 0; i < steps.length; i++) {
            await this.delay(1500);
            document.getElementById(steps[i]).classList.add('active');
            document.getElementById(steps[i]).querySelector('i').className = 'fas fa-check-circle';
        }

        await this.delay(1000);
        
        // Calculate archetype and scores
        this.calculateArchetype();
        this.calculateReadinessScore();
        
        // Show archetype reveal
        this.showArchetypeReveal();
    }

    calculateArchetype() {
        // Simplified archetype calculation based on user profile
        const scores = {
            analytical_builder: 0,
            creative_innovator: 0,
            people_champion: 0,
            strategic_leader: 0,
            methodical_specialist: 0,
            research_explorer: 0
        };

        // Subject preferences
        const subjects = this.userProfile.subject_strength || [];
        if (subjects.includes('mathematics') || subjects.includes('physics')) scores.analytical_builder += 20;
        if (subjects.includes('computer_science')) scores.analytical_builder += 15;
        if (subjects.includes('arts') || subjects.includes('english')) scores.creative_innovator += 20;
        if (subjects.includes('biology') || subjects.includes('social_sciences')) scores.research_explorer += 15;
        if (subjects.includes('economics') || subjects.includes('accounts')) scores.methodical_specialist += 15;

        // Weekend activity
        const weekend = this.userProfile.weekend_activity;
        if (weekend === 'build_create') scores.analytical_builder += 25;
        if (weekend === 'solve_puzzles') scores.research_explorer += 25;
        if (weekend === 'create_art') scores.creative_innovator += 25;
        if (weekend === 'help_others') scores.people_champion += 25;
        if (weekend === 'start_business') scores.strategic_leader += 25;

        // Personality scenario
        const scenario = this.userProfile.personality_scenario;
        if (scenario === 'leader') scores.strategic_leader += 20;
        if (scenario === 'researcher') scores.research_explorer += 20;
        if (scenario === 'creative') scores.creative_innovator += 20;
        if (scenario === 'executor') scores.analytical_builder += 15;
        if (scenario === 'collaborator') scores.people_champion += 20;
        if (scenario === 'analyzer') scores.methodical_specialist += 20;

        // Career type preference
        const careerType = this.userProfile.career_type_preference;
        if (careerType === 'startup' || careerType === 'entrepreneur') scores.strategic_leader += 15;
        if (careerType === 'creative') scores.creative_innovator += 20;
        if (careerType === 'government') scores.methodical_specialist += 15;

        // Find highest score
        let maxScore = 0;
        let topArchetype = 'analytical_builder';
        
        for (const [archetype, score] of Object.entries(scores)) {
            if (score > maxScore) {
                maxScore = score;
                topArchetype = archetype;
            }
        }

        this.userProfile.archetype = topArchetype;
        this.userProfile.archetypeScore = scores;
    }

    calculateReadinessScore() {
        let score = 0;

        // Academic performance
        const perf = this.userProfile.academic_performance;
        if (perf === 'excellent') score += 25;
        else if (perf === 'very_good') score += 20;
        else if (perf === 'good') score += 15;
        else score += 10;

        // Skills
        const skills = this.userProfile.existing_skills || [];
        score += Math.min(skills.length * 5, 25);

        // Digital literacy
        const tech = this.userProfile.technical_comfort;
        if (tech === 'expert') score += 20;
        else if (tech === 'advanced') score += 15;
        else if (tech === 'intermediate') score += 10;
        else score += 5;

        // Competitive exam preparation
        const exams = this.userProfile.competitive_exams || [];
        if (exams.length > 0 && !exams.includes('none')) score += 15;

        // Planning (higher education)
        if (this.userProfile.higher_education && this.userProfile.higher_education !== 'no_plans') {
            score += 15;
        }

        this.userProfile.readinessScore = Math.min(score, 100);
    }

    showArchetypeReveal() {
        const archetype = this.archetypes[this.userProfile.archetype];
        
        this.showScreen('archetype-screen');
        
        // Animate reveal
        setTimeout(() => {
            document.getElementById('archetype-icon').textContent = archetype.icon;
            document.getElementById('archetype-name').textContent = archetype.name;
            document.getElementById('archetype-description').textContent = archetype.description;
            
            const traitsContainer = document.getElementById('archetype-traits');
            traitsContainer.innerHTML = archetype.traits.map(trait => 
                `<span class="trait-badge">${trait}</span>`
            ).join('');
        }, 500);
    }

    showDashboard() {
        this.showScreen('dashboard-screen');
        
        // Update archetype badge
        const archetype = this.archetypes[this.userProfile.archetype];
        document.getElementById('archetype-badge').textContent = `${archetype.icon} ${archetype.name}`;
        
        // Generate career matches
        this.generateCareerMatches();
        
        // Render charts
        setTimeout(() => {
            this.renderPersonalityChart();
            this.renderSkillsChart();
            this.renderInterestHeatmap();
            this.renderReadinessGauge();
        }, 100);
    }

    generateCareerMatches() {
        const careers = this.initializeIndianCareers();
        const archetype = this.archetypes[this.userProfile.archetype];
        
        // Score each career
        const scoredCareers = careers.map(career => {
            let score = 0;
            
            // Archetype match
            if (archetype.careers.includes(career.id)) score += 40;
            
            // Add other scoring logic...
            score += Math.random() * 30; // Simplified for now
            
            return { ...career, matchScore: Math.min(Math.round(score), 100) };
        });

        // Sort and take top 3
        const topCareers = scoredCareers.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
        
        // Render career matches
        this.renderCareerMatches(topCareers);
        this.renderDetailedCareers(topCareers);
        this.renderCareerRoadmaps(topCareers);
        this.renderSkillGapAnalysis(topCareers[0]);
    }

    renderCareerMatches(careers) {
        const container = document.getElementById('career-matches');
        container.innerHTML = careers.map((career, index) => `
            <div class="career-match-card rank-${index + 1}">
                <div class="match-rank">#${index + 1}</div>
                <div class="match-icon">${career.icon}</div>
                <div class="match-content">
                    <h4>${career.title}</h4>
                    <p>${career.shortDesc}</p>
                </div>
                <div class="match-score">
                    <div class="score-circle" style="background: conic-gradient(#4ade80 ${career.matchScore * 3.6}deg, #e5e7eb 0deg)">
                        <span>${career.matchScore}%</span>
                    </div>
                    <span class="score-label">Match</span>
                </div>
            </div>
        `).join('');
    }

    renderDetailedCareers(careers) {
        const container = document.getElementById('detailed-careers');
        container.innerHTML = careers.map(career => `
            <div class="detailed-career-card">
                <div class="career-card-header">
                    <div class="career-icon-large">${career.icon}</div>
                    <div>
                        <h3>${career.title}</h3>
                        <p class="career-tagline">${career.description}</p>
                    </div>
                    <div class="match-badge">${career.matchScore}% Match</div>
                </div>
                
                <div class="why-matches">
                    <h4>🎯 Why This Matches You</h4>
                    <ul>
                        ${career.whyMatch.map(reason => `<li>${reason}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="career-stats-grid">
                    <div class="stat-item">
                        <div class="stat-icon">💰</div>
                        <div>
                            <div class="stat-label">Starting Salary</div>
                            <div class="stat-value">${career.salary.entry}</div>
                        </div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-icon">📈</div>
                        <div>
                            <div class="stat-label">Growth Salary</div>
                            <div class="stat-value">${career.salary.mid}</div>
                        </div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-icon">📊</div>
                        <div>
                            <div class="stat-label">Market Demand</div>
                            <div class="stat-value">${career.demand}</div>
                        </div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-icon">🎓</div>
                        <div>
                            <div class="stat-label">Education</div>
                            <div class="stat-value">${career.education}</div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderCareerRoadmaps(careers) {
        const container = document.getElementById('career-roadmaps');
        container.innerHTML = careers.map(career => `
            <div class="roadmap-card">
                <h3>${career.icon} ${career.title} Roadmap</h3>
                <div class="roadmap-timeline">
                    ${career.roadmap.map((step, index) => `
                        <div class="timeline-step">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-details">
                                <h4>${step.title}</h4>
                                <div class="step-meta">
                                    <span class="step-duration"><i class="fas fa-clock"></i> ${step.duration}</span>
                                    <span class="step-cost"><i class="fas fa-rupee-sign"></i> ${step.cost}</span>
                                </div>
                                <p>${step.description}</p>
                                <div class="step-resources">
                                    <strong>Resources:</strong> ${step.resources.join(', ')}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    renderSkillGapAnalysis(career) {
        const container = document.getElementById('skill-gap-analysis');
        const userSkills = this.userProfile.existing_skills || [];
        const requiredSkills = career.requiredSkills || [];
        
        const hasSkills = requiredSkills.filter(skill => userSkills.includes(skill));
        const missingSkills = requiredSkills.filter(skill => !userSkills.includes(skill));
        
        const readiness = Math.round((hasSkills.length / requiredSkills.length) * 100);

        container.innerHTML = `
            <div class="skill-gap-header">
                <h3>Target Career: ${career.title}</h3>
                <div class="readiness-score-big">
                    <div class="score-circle-big" style="background: conic-gradient(#4ade80 ${readiness * 3.6}deg, #e5e7eb 0deg)">
                        <span>${readiness}%</span>
                    </div>
                    <p>Career Ready</p>
                </div>
            </div>
            
            <div class="skills-comparison">
                <div class="skills-column">
                    <h4 class="skills-you-have">✅ Skills You Have</h4>
                    ${hasSkills.map(skill => `<div class="skill-item has">${skill}</div>`).join('')}
                </div>
                <div class="skills-column">
                    <h4 class="skills-missing">📚 Skills to Learn</h4>
                    ${missingSkills.map(skill => `<div class="skill-item missing">${skill}</div>`).join('')}
                </div>
            </div>
            
            <div class="learning-recommendations">
                <h4>📖 Recommended Learning Path</h4>
                ${missingSkills.map(skill => `
                    <div class="learning-item">
                        <div class="learning-skill">${skill}</div>
                        <div class="learning-resources">
                            <span class="resource-badge">Coursera</span>
                            <span class="resource-badge">Udemy</span>
                            <span class="resource-badge">YouTube</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    renderPersonalityChart() {
        const ctx = document.getElementById('personalityChart');
        if (!ctx) return;

        const archetype = this.archetypes[this.userProfile.archetype];
        
        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Analytical', 'Creative', 'Social', 'Leadership', 'Technical', 'Organized'],
                datasets: [{
                    label: 'Your Profile',
                    data: [75, 60, 70, 65, 80, 70],
                    backgroundColor: archetype.color + '40',
                    borderColor: archetype.color,
                    borderWidth: 2
                }]
            },
            options: {
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100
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

    renderSkillsChart() {
        const ctx = document.getElementById('skillsChart');
        if (!ctx) return;

        new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: ['Technical', 'Creative', 'Communication', 'Problem Solving', 'Leadership'],
                datasets: [{
                    data: [85, 70, 75, 90, 65],
                    backgroundColor: [
                        '#3b82f6',
                        '#8b5cf6',
                        '#ef4444',
                        '#f59e0b',
                        '#10b981'
                    ]
                }]
            },
            options: {
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderInterestHeatmap() {
        const container = document.getElementById('interestHeatmap');
        const interests = [
            { name: 'Technology', score: 90 },
            { name: 'Business', score: 70 },
            { name: 'Arts & Design', score: 60 },
            { name: 'Science', score: 85 },
            { name: 'Social Work', score: 50 }
        ];

        container.innerHTML = interests.map(interest => `
            <div class="interest-bar">
                <div class="interest-label">${interest.name}</div>
                <div class="interest-bar-track">
                    <div class="interest-bar-fill" style="width: ${interest.score}%"></div>
                </div>
                <div class="interest-score">${interest.score}%</div>
            </div>
        `).join('');
    }

    renderReadinessGauge() {
        const container = document.getElementById('readinessGauge');
        const score = this.userProfile.readinessScore;

        container.innerHTML = `
            <div class="gauge-container">
                <div class="gauge-circle" style="background: conic-gradient(#4ade80 ${score * 3.6}deg, #e5e7eb 0deg)">
                    <div class="gauge-inner">
                        <div class="gauge-score">${score}%</div>
                        <div class="gauge-label">Ready</div>
                    </div>
                </div>
                <p class="gauge-description">
                    ${score >= 80 ? 'You\'re well-prepared!' : score >= 60 ? 'Good foundation, keep building!' : 'Focus on skill development!'}
                </p>
            </div>
        `;
    }

    runSimulation() {
        const scenario = document.getElementById('simulation-scenario').value;
        const resultsContainer = document.getElementById('simulation-results');

        resultsContainer.innerHTML = `
            <div class="simulation-loading">
                <div class="spinner-small"></div>
                <p>Running simulation...</p>
            </div>
        `;

        setTimeout(() => {
            const simResults = this.calculateSimulation(scenario);
            resultsContainer.innerHTML = `
                <div class="simulation-result">
                    <h3>📊 Simulation Results</h3>
                    <div class="simulation-comparison">
                        <div class="sim-column">
                            <h4>Current Path</h4>
                            ${simResults.current.map(career => `
                                <div class="sim-career">${career.title} - ${career.score}%</div>
                            `).join('')}
                        </div>
                        <div class="sim-arrow">→</div>
                        <div class="sim-column highlighted">
                            <h4>With ${this.getScenarioName(scenario)}</h4>
                            ${simResults.simulated.map(career => `
                                <div class="sim-career improved">${career.title} - ${career.score}% ↑</div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="sim-insights">
                        <h4>💡 Key Insights</h4>
                        <ul>
                            ${simResults.insights.map(insight => `<li>${insight}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;
        }, 1500);
    }

    calculateSimulation(scenario) {
        // Simplified simulation logic
        return {
            current: [
                { title: 'Software Engineer', score: 75 },
                { title: 'Data Analyst', score: 68 },
                { title: 'Product Manager', score: 62 }
            ],
            simulated: [
                { title: 'Software Engineer', score: 85 },
                { title: 'Data Scientist', score: 80 },
                { title: 'ML Engineer', score: 75 }
            ],
            insights: [
                'Your match score for tech roles increases by 10-15%',
                'New career paths become accessible',
                'Starting salary potential increases by ₹3-5 LPA'
            ]
        };
    }

    getScenarioName(scenario) {
        const names = {
            learn_coding: 'Coding Skills',
            study_abroad: 'Foreign Education',
            mba: 'MBA Degree',
            startup: 'Startup Experience',
            govt_job: 'Govt. Job Prep',
            upskill_data: 'Data Science Skills'
        };
        return names[scenario] || scenario;
    }

    showParentMode() {
        document.querySelectorAll('.detail-view').forEach(view => view.classList.remove('active'));
        document.getElementById('parent-view').classList.add('active');
        this.renderParentContent();
    }

    closeParentMode() {
        document.getElementById('parent-view').classList.remove('active');
        document.getElementById('matches-view').classList.add('active');
    }

    renderParentContent() {
        const container = document.getElementById('parent-content');
        const archetype = this.archetypes[this.userProfile.archetype];
        
        container.innerHTML = `
            <div class="parent-section">
                <h3>📋 Career Path Summary for Parents</h3>
                <p>Based on comprehensive assessment, here's what we found about your child:</p>
                
                <div class="parent-card">
                    <h4>Career Personality: ${archetype.name}</h4>
                    <p>${archetype.description}</p>
                </div>
                
                <div class="parent-card">
                    <h4>✅ Strengths</h4>
                    <ul>
                        ${archetype.traits.map(trait => `<li>${trait}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="parent-card">
                    <h4>💼 Recommended Career Paths</h4>
                    <p>These careers offer:</p>
                    <ul>
                        <li>✓ Good job stability and growth</li>
                        <li>✓ Competitive salaries in Indian market</li>
                        <li>✓ Clear education pathways</li>
                        <li>✓ Strong industry demand</li>
                    </ul>
                </div>
                
                <div class="parent-card">
                    <h4>📚 Education Recommendations</h4>
                    <p>Focus on developing skills in science, technology, and problem-solving. Consider entrance exams for IITs/NITs for engineering paths.</p>
                </div>
                
                <div class="parent-card">
                    <h4>💰 Investment & Timeline</h4>
                    <p>Expected education investment: ₹5-15 lakhs over 4-6 years</p>
                    <p>Time to career establishment: 4-7 years</p>
                    <p>Expected starting salary: ₹4-8 LPA</p>
                    <p>Mid-career salary potential: ₹12-25 LPA</p>
                </div>
            </div>
        `;
    }

    switchView(view) {
        document.querySelectorAll('.view-tab').forEach(tab => tab.classList.remove('active'));
        event.target.classList.add('active');
        
        document.querySelectorAll('.detail-view').forEach(v => v.classList.remove('active'));
        document.getElementById(`${view}-view`).classList.add('active');
    }

    downloadReport() {
        // Generate comprehensive HTML report
        const report = this.generateHTMLReport();
        const blob = new Blob([report], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CareerCompass-Report-${new Date().toISOString().split('T')[0]}.html`;
        a.click();
        URL.revokeObjectURL(url);
    }

    generateHTMLReport() {
        const archetype = this.archetypes[this.userProfile.archetype];
        return `
<!DOCTYPE html>
<html>
<head>
    <title>Career Discovery Report - CareerCompass.AI</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; }
        h1 { color: #2563eb; }
        .section { margin: 30px 0; padding: 20px; background: #f3f4f6; border-radius: 8px; }
        .archetype { background: ${archetype.color}20; padding: 20px; border-left: 4px solid ${archetype.color}; }
    </style>
</head>
<body>
    <h1>🧭 Your Career Discovery Report</h1>
    <p>Generated on ${new Date().toLocaleDateString()}</p>
    
    <div class="archetype">
        <h2>${archetype.icon} ${archetype.name}</h2>
        <p>${archetype.description}</p>
    </div>
    
    <div class="section">
        <h3>📊 Career Readiness Score</h3>
        <p><strong>${this.userProfile.readinessScore}%</strong></p>
    </div>
    
    <div class="section">
        <h3>🎯 Top Career Matches</h3>
        <p>Detailed career recommendations and roadmaps are available in your dashboard.</p>
    </div>
    
    <footer style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
        <p>Generated by CareerCompass.AI - India's AI-Powered Career Discovery Platform</p>
    </footer>
</body>
</html>
        `;
    }

    saveProgress() {
        try {
            localStorage.setItem('careercompass_profile', JSON.stringify(this.userProfile));
            localStorage.setItem('careercompass_index', this.currentQuestionIndex.toString());
        } catch (e) {
            console.warn('Could not save progress:', e);
        }
    }

    loadSavedProgress() {
        try {
            const saved = localStorage.getItem('careercompass_profile');
            if (saved) {
                this.userProfile = JSON.parse(saved);
            }
        } catch (e) {
            console.warn('Could not load progress:', e);
        }
    }

    restartAssessment() {
        if (confirm('Are you sure you want to start a new assessment? Your current progress will be lost.')) {
            localStorage.clear();
            location.reload();
        }
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
        document.getElementById(screenId)?.classList.add('active');
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    initializeIndianCareers() {
        return [
            {
                id: 'software_engineer',
                title: 'Software Engineer',
                icon: '💻',
                shortDesc: 'Build apps, websites, and software systems',
                description: 'Design, develop, and maintain software applications that power the digital world.',
                salary: {
                    entry: '₹4-8 LPA',
                    mid: '₹12-25 LPA',
                    senior: '₹25-60 LPA'
                },
                demand: 'Very High 🔥',
                education: 'B.Tech/BCA/Self-taught',
                whyMatch: [
                    'Strong match with your analytical and problem-solving abilities',
                    'Aligns with your interest in technology and building things',
                    'High demand in Indian job market with excellent growth potential'
                ],
                requiredSkills: ['programming', 'data_analysis', 'problem_solving'],
                roadmap: [
                    {
                        title: 'Learn Programming Fundamentals',
                        duration: '2-3 months',
                        cost: '₹0-10,000',
                        description: 'Master Python/Java basics, data structures, algorithms',
                        resources: ['freeCodeCamp', 'Codecademy', 'The Odin Project']
                    },
                    {
                        title: 'Build Portfolio Projects',
                        duration: '3-4 months',
                        cost: '₹0',
                        description: 'Create 3-5 real projects to showcase skills',
                        resources: ['GitHub', 'Personal website', 'Open source contributions']
                    },
                    {
                        title: 'Learn Framework & Tools',
                        duration: '2-3 months',
                        cost: '₹5,000-20,000',
                        description: 'React/Angular, Node.js, databases',
                        resources: ['Udemy', 'Coursera', 'YouTube tutorials']
                    },
                    {
                        title: 'Interview Preparation',
                        duration: '1-2 months',
                        cost: '₹0-15,000',
                        description: 'DSA, system design, mock interviews',
                        resources: ['LeetCode', 'InterviewBit', 'GeeksforGeeks']
                    },
                    {
                        title: 'Apply & Network',
                        duration: '2-4 months',
                        cost: '₹0',
                        description: 'Job applications, LinkedIn networking, referrals',
                        resources: ['LinkedIn', 'Naukri', 'AngelList']
                    }
                ]
            },
            {
                id: 'data_scientist',
                title: 'Data Scientist',
                icon: '📊',
                shortDesc: 'Analyze data to drive business decisions',
                description: 'Use statistical analysis and machine learning to extract insights from data.',
                salary: {
                    entry: '₹6-12 LPA',
                    mid: '₹15-30 LPA',
                    senior: '₹30-60 LPA'
                },
                demand: 'Very High 🔥',
                education: 'B.Tech/M.Sc Statistics/MBA',
                whyMatch: [
                    'Perfect for your analytical mindset and love for problem-solving',
                    'Combines mathematics, programming, and business insights',
                    'One of the hottest careers in India with massive demand'
                ],
                requiredSkills: ['programming', 'data_analysis', 'mathematics'],
                roadmap: [
                    {
                        title: 'Master Python & SQL',
                        duration: '2 months',
                        cost: '₹0-8,000',
                        description: 'Learn Python for data analysis, SQL for databases',
                        resources: ['DataCamp', 'Kaggle Learn', 'Mode Analytics']
                    },
                    {
                        title: 'Statistics & Mathematics',
                        duration: '2-3 months',
                        cost: '₹5,000-15,000',
                        description: 'Probability, statistics, linear algebra',
                        resources: ['Khan Academy', 'Coursera Statistics', 'StatQuest']
                    },
                    {
                        title: 'Machine Learning',
                        duration: '3-4 months',
                        cost: '₹10,000-30,000',
                        description: 'ML algorithms, scikit-learn, TensorFlow',
                        resources: ['Coursera ML', 'fast.ai', 'Google ML Crash Course']
                    },
                    {
                        title: 'Build Data Projects',
                        duration: '2-3 months',
                        cost: '₹0',
                        description: 'Real-world projects, Kaggle competitions',
                        resources: ['Kaggle', 'GitHub', 'Personal blog']
                    },
                    {
                        title: 'Apply for Junior Roles',
                        duration: '1-3 months',
                        cost: '₹0',
                        description: 'Data analyst, junior data scientist positions',
                        resources: ['LinkedIn', 'AngelList', 'Internshala']
                    }
                ]
            },
            {
                id: 'product_manager',
                title: 'Product Manager',
                icon: '🎯',
                shortDesc: 'Lead product strategy and development',
                description: 'Define product vision, strategy, and roadmap while working with engineering and design teams.',
                salary: {
                    entry: '₹8-15 LPA',
                    mid: '₹18-35 LPA',
                    senior: '₹35-70 LPA'
                },
                demand: 'High 📈',
                education: 'B.Tech/MBA preferred',
                whyMatch: [
                    'Ideal for your strategic thinking and leadership abilities',
                    'Combines tech understanding with business acumen',
                    'High-growth role in Indian startups and tech companies'
                ],
                requiredSkills: ['leadership', 'communication', 'data_analysis'],
                roadmap: []
            }
        ];
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.careerCompass = new CareerCompassIndia();
});
