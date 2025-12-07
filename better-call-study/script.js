// Data - S4 KTU CS Subjects (Approximate based on 2019/2024 schemes)
// User mentioned 2024 scheme. I'll put placeholders that they can easily verify.
const subjectsData = [
    {
        id: 'MAT206',
        name: 'Graph Theory',
        code: 'MAT 206',
        icon: 'network'
    },
    {
        id: 'CST202',
        name: 'Computer Org. & Arch.',
        code: 'CST 202',
        icon: 'cpu'
    },
    {
        id: 'CST204',
        name: 'Database Management',
        code: 'CST 204',
        icon: 'database'
    },
    {
        id: 'CST206',
        name: 'Operating Systems',
        code: 'CST 206',
        icon: 'terminal-square'
    },
    {
        id: 'EST200',
        name: 'Design & Engineering',
        code: 'EST 200',
        icon: 'pen-tool'
    },
    {
        id: 'MCN202',
        name: 'Constitution of India',
        code: 'MCN 202',
        icon: 'book'
    }
];

const modulesData = {
    // This implies every subject has 5 modules usually in KTU
    'MAT206': [
        { title: 'Module 1: Introduction to Graphs', resources: ['Lecture Notes PDF', 'YouTube Playlist'] },
        { title: 'Module 2: Trees & Connectivity', resources: ['Question Bank', 'Short Notes'] },
        { title: 'Module 3: Euler & Hamilton', resources: ['Solved Problems'] },
        { title: 'Module 4: Planarity', resources: ['Textbook Chapter'] },
        { title: 'Module 5: Matrix Rep', resources: ['Previous Year QP'] }
    ],
    // Generic fallback for others
    'default': [
        { title: 'Module 1', resources: ['Notes (Coming Soon)', 'Syllabus'] },
        { title: 'Module 2', resources: ['Notes (Coming Soon)'] },
        { title: 'Module 3', resources: ['Notes (Coming Soon)'] },
        { title: 'Module 4', resources: ['Notes (Coming Soon)'] },
        { title: 'Module 5', resources: ['Notes (Coming Soon)'] }
    ]
};

// State
let user = {
    name: '',
    division: ''
};

// DOM Elements
const views = {
    landing: document.getElementById('landing-view'),
    subjects: document.getElementById('subjects-view'),
    modules: document.getElementById('modules-view')
};

const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const divisionInput = document.getElementById('division');

const displayName = document.getElementById('display-name');
const displayDivision = document.getElementById('display-division');

const subjectsGrid = document.getElementById('subjects-grid');
const modulesList = document.getElementById('modules-list');
const currentSubjectTitle = document.getElementById('current-subject-title');
const backToSubjectsBtn = document.getElementById('back-to-subjects');

// App Logic

function switchView(viewName) {
    // Hide all
    Object.values(views).forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('active');
    });
    // Show target
    views[viewName].classList.remove('hidden');
    views[viewName].classList.add('active');

    // Refresh icons just in case
    if (window.lucide) lucide.createIcons();
}

function init() {
    // Check if we want persistent login? for now, session only as per request flow

    // Login Handler
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = usernameInput.value.trim();
        const division = divisionInput.value;

        if (name && division) {
            user.name = name;
            user.division = division;

            // Update UI
            displayName.textContent = user.name;
            displayDivision.textContent = user.division;

            // Render Subjects
            renderSubjects();

            // Switch
            switchView('subjects');
        }
    });

    // Back Button
    backToSubjectsBtn.addEventListener('click', () => {
        switchView('subjects');
    });
}

function renderSubjects() {
    subjectsGrid.innerHTML = '';

    subjectsData.forEach(sub => {
        const card = document.createElement('div');
        card.className = 'subject-card animate-slide-up';
        card.onclick = () => openSubject(sub);

        card.innerHTML = `
            <h3>${sub.code}</h3>
            <p>${sub.name}</p>
            <i data-lucide="${sub.icon}" class="icon"></i>
        `;
        subjectsGrid.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();
}

function openSubject(subject) {
    currentSubjectTitle.textContent = subject.name.toUpperCase();
    renderModules(subject.id);
    switchView('modules');
}

function renderModules(subjectId) {
    modulesList.innerHTML = '';
    const modules = modulesData[subjectId] || modulesData['default'];

    modules.forEach((mod, index) => {
        const item = document.createElement('div');
        item.className = 'module-item';

        // Accordion Header
        const header = document.createElement('div');
        header.className = 'module-header';
        header.innerHTML = `
            <span class="module-title">${mod.title}</span>
            <i data-lucide="chevron-down"></i>
        `;

        // Accordion Content
        const content = document.createElement('div');
        content.className = 'module-content';

        if (mod.resources && mod.resources.length > 0) {
            mod.resources.forEach(res => {
                const link = document.createElement('a');
                link.href = '#';
                link.className = 'resource-link';
                link.innerHTML = `
                    <span>${res}</span>
                    <i data-lucide="download" style="width: 16px;"></i>
                `;
                content.appendChild(link);
            });
        } else {
            content.innerHTML = '<p style="color:#666; font-style:italic;">No resources yet.</p>';
        }

        // Toggle Logic
        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            // Close others if desired, or allow multiple open
            // document.querySelectorAll('.module-item').forEach(i => i.classList.remove('open'));

            if (isOpen) {
                item.classList.remove('open');
            } else {
                item.classList.add('open');
            }
            if (window.lucide) lucide.createIcons();
        });

        item.appendChild(header);
        item.appendChild(content);
        modulesList.appendChild(item);
    });

    if (window.lucide) lucide.createIcons();
}

// Run
init();
