document.addEventListener('DOMContentLoaded', function() {
    
    // --- 0. THEME SETUP ---
    const themeToggle = document.getElementById('themeToggle');
    const iconTheme = document.getElementById('iconTheme');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-bs-theme', savedTheme);
    updateIcon(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = htmlElement.getAttribute('data-bs-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlElement.setAttribute('data-bs-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateIcon(newTheme);
        });
    }

    function updateIcon(theme) {
        if (!iconTheme) return;
        if (theme === 'dark') {
            iconTheme.classList.remove('bi-sun-fill');
            iconTheme.classList.add('bi-moon-stars-fill');
        } else {
            iconTheme.classList.remove('bi-moon-stars-fill');
            iconTheme.classList.add('bi-sun-fill');
        }
    }

    // --- 1. PASSWORD TOGGLE ---
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const inputId = this.getAttribute('data-target');
            const input = document.getElementById(inputId);
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text'; 
                icon.classList.remove('bi-eye');
                icon.classList.add('bi-eye-slash');
            } else {
                input.type = 'password'; 
                icon.classList.remove('bi-eye-slash');
                icon.classList.add('bi-eye');
            }
        });
    });

    // --- 2. GLOBAL AUTH & DATA ---
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const logoutBtn = document.getElementById('logout');
    const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
    
    const currentUsername = localStorage.getItem('currentUsername') || 'guest';

    // Default Placeholder Image
    const defaultImg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23cccccc'%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/%3E%3C/svg%3E";

    // Load Profil
    const profileKey = 'profile_' + currentUsername; 
    let profile = JSON.parse(localStorage.getItem(profileKey)) || {
        name: 'Student', 
        id: '',          
        course: '',      
        img: defaultImg 
    };

    // Redirect Logic
    const isAuthPage = window.location.pathname.includes('index.html') || window.location.pathname.includes('register.html');
    
    if (!isAuthPage && !isLoggedIn) {
        window.location.href = 'index.html';
    }
    if (isAuthPage && isLoggedIn) {
        window.location.href = 'dashboard.html';
    }

    // --- 3. REGISTER LOGIC ---
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const u = document.getElementById('regUsername').value;
            const p = document.getElementById('regPassword').value;
            const name = document.getElementById('regFullName').value;

            let users = JSON.parse(localStorage.getItem('usersDB')) || [];

            if (users.find(user => user.username === u)) {
                alert("Username already taken!");
                return;
            }

            users.push({ username: u, password: p, fullName: name });
            localStorage.setItem('usersDB', JSON.stringify(users));

            // Setup Profile Kosong
            const newProfile = {
                name: name,
                id: '',      
                course: '',  
                img: defaultImg
            };
            localStorage.setItem('profile_' + u, JSON.stringify(newProfile));
            
            alert("Registration Successful! Please login.");
            window.location.href = 'index.html';
        });
    }

    // --- 4. LOGIN LOGIC ---
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const u = document.getElementById('username').value;
            const p = document.getElementById('password').value;

            // Admin Backdoor
            if (u === 'admin' && p === 'admin') {
                loginSuccess({ username: 'admin', fullName: 'System Admin' });
                return;
            }

            let users = JSON.parse(localStorage.getItem('usersDB')) || [];
            const validUser = users.find(user => user.username === u && user.password === p);

            if (validUser) {
                loginSuccess(validUser);
            } else {
                const err = document.getElementById('errorMessage');
                if(err) err.classList.remove('d-none');
            }
        });
    }

    function loginSuccess(user) {
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('currentUsername', user.username);
        
        // Safety Check
        if (!localStorage.getItem('profile_' + user.username)) {
            const initialProfile = {
                name: user.fullName || 'Student',
                id: '',      
                course: '',  
                img: defaultImg
            };
            localStorage.setItem('profile_' + user.username, JSON.stringify(initialProfile));
        }
        
        window.location.href = 'dashboard.html';
    }

    // --- 5. LOGOUT LOGIC ---
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('loggedIn');
            localStorage.removeItem('currentUsername');
            window.location.href = 'index.html';
        });
    }

    // --- 6. DASHBOARD LOGIC ---
    const dashNameEl = document.getElementById('dashName');
    if (dashNameEl) {
        dashNameEl.textContent = profile.name;
        
        if(document.getElementById('dashId')) {
            document.getElementById('dashId').textContent = profile.id ? "ID: " + profile.id : ""; 
        }
        if(document.getElementById('dashCourse')) {
            document.getElementById('dashCourse').textContent = profile.course ? profile.course : "";
        }
        
        const imgEl = document.getElementById('dashPic');
        if(imgEl) {
            imgEl.src = profile.img || defaultImg;
            imgEl.onerror = function() { this.src = defaultImg; };
        }
        
        if(document.getElementById('welcomeName')) document.getElementById('welcomeName').textContent = profile.name;

        const tasks = JSON.parse(localStorage.getItem('tasks_' + currentUsername)) || [];
        const projects = JSON.parse(localStorage.getItem('projects_' + currentUsername)) || [];

        if(document.getElementById('totalTasks')) document.getElementById('totalTasks').textContent = tasks.length;
        if(document.getElementById('totalProjects')) document.getElementById('totalProjects').textContent = projects.length;
        
        // Chart 1: Tasks
        const pendingCount = tasks.filter(t => t.status === 'Pending').length;
        const progressCount = tasks.filter(t => t.status === 'In Progress').length;
        const completedCount = tasks.filter(t => t.status === 'Completed').length;

        const taskCardTitle = document.querySelector('#taskChart')?.closest('.card')?.querySelector('.card-title');
        if(taskCardTitle) taskCardTitle.innerHTML = '<i class="bi bi-pie-chart-fill text-danger me-2"></i>Task Status';

        const ctxTask = document.getElementById('taskChart');
        if(ctxTask) {
            new Chart(ctxTask.getContext('2d'), {
                type: 'polarArea',
                data: {
                    labels: ['Pending', 'In Progress', 'Completed'],
                    datasets: [{
                        label: 'Tasks',
                        data: [pendingCount, progressCount, completedCount],
                        backgroundColor: ['rgba(220, 53, 69, 0.8)', 'rgba(255, 193, 7, 0.8)', 'rgba(25, 135, 84, 0.8)'],
                        borderWidth: 0
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false, scales: { r: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { display: false, backdropColor: 'transparent' } } }, plugins: { legend: { position: 'bottom', labels: { color: '#aaa', padding: 15 } } } }
            });
        }

        // Chart 2: Projects
        const highCount = projects.filter(p => p.priority === 'High').length;
        const mediumCount = projects.filter(p => p.priority === 'Medium').length;
        const lowCount = projects.filter(p => p.priority === 'Low').length;

        const ctxProject = document.getElementById('projectChart');
        if(ctxProject) {
            new Chart(ctxProject.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: ['High', 'Medium', 'Low'],
                    datasets: [{
                        data: [highCount, mediumCount, lowCount],
                        backgroundColor: ['#dc3545', '#ffc107', '#198754'],
                        borderWidth: 0, hoverOffset: 4
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#aaa', padding: 20 } } } }
            });
        }
    }

    // --- 7. PROFILE PAGE LOGIC ---
    if (window.location.pathname.includes('profile.html')) {
        if(document.getElementById('displayName')) document.getElementById('displayName').textContent = profile.name;
        if(document.getElementById('displayId')) document.getElementById('displayId').textContent = profile.id;
        if(document.getElementById('displayCourse')) document.getElementById('displayCourse').textContent = profile.course;
        
        const profileImgEl = document.getElementById('displayPic');
        if(profileImgEl) {
            profileImgEl.src = profile.img || defaultImg;
            profileImgEl.onerror = function() { this.src = defaultImg; };
        }

        if(document.getElementById('pName')) document.getElementById('pName').value = profile.name;
        if(document.getElementById('pId')) document.getElementById('pId').value = profile.id;
        if(document.getElementById('pCourse')) document.getElementById('pCourse').value = profile.course;

        const fileInputDiv = document.getElementById('pFile')?.parentElement;
        if(fileInputDiv && !document.getElementById('removePicBtn')) {
            const removeBtn = document.createElement('button');
            removeBtn.type = 'button'; removeBtn.id = 'removePicBtn'; removeBtn.className = 'btn btn-outline-secondary btn-sm mt-2 w-100';
            removeBtn.innerHTML = '<i class="bi bi-trash"></i> Remove Picture';
            removeBtn.onclick = function() {
                if(confirm('Remove profile picture?')) {
                    profile.img = defaultImg;
                    document.getElementById('displayPic').src = defaultImg;
                    localStorage.setItem(profileKey, JSON.stringify(profile));
                    alert('Picture removed!');
                }
            };
            fileInputDiv.appendChild(removeBtn);
        }

        const profileForm = document.getElementById('profileForm');
        if (profileForm) {
            profileForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const newName = document.getElementById('pName').value;
                const newId = document.getElementById('pId').value;
                const newCourse = document.getElementById('pCourse').value;
                const fileInput = document.getElementById('pFile');
                
                const save = (img) => {
                    profile.name = newName; profile.id = newId; profile.course = newCourse; profile.img = img;
                    localStorage.setItem(profileKey, JSON.stringify(profile)); alert('Saved!'); location.reload();
                };
                if (fileInput.files && fileInput.files[0]) {
                    const reader = new FileReader(); reader.onload = (e) => save(e.target.result); reader.readAsDataURL(fileInput.files[0]);
                } else { save(profile.img); }
            });
        }
    }

    // --- 8. TASKS LOGIC ---
    if (window.location.pathname.includes('tasks.html')) {
        loadTasks();
        const searchInput = document.getElementById('searchInput');
        if(searchInput) searchInput.addEventListener('keyup', (e) => loadTasks(e.target.value.toLowerCase()));

        const tForm = document.getElementById('taskForm');
        const modalEl = document.getElementById('taskModal');

        if (modalEl) {
            modalEl.addEventListener('hidden.bs.modal', () => {
                tForm.reset(); delete tForm.dataset.editingId;
                modalEl.querySelector('.modal-title').textContent = 'Create New Task';
            });
        }

        if(tForm) {
            tForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const title = document.getElementById('taskTitle').value;
                const subject = document.getElementById('taskSubject').value;
                const date = document.getElementById('taskDate').value;
                const status = document.getElementById('taskStatus').value;
                const editingId = tForm.dataset.editingId;
                
                let tasks = JSON.parse(localStorage.getItem('tasks_' + currentUsername)) || [];

                if (editingId) {
                    const index = tasks.findIndex(t => t.id == editingId);
                    if (index > -1) tasks[index] = { id: parseInt(editingId), title, subject, date, status };
                } else {
                    tasks.push({ id: Date.now(), title, subject, date, status });
                }

                localStorage.setItem('tasks_' + currentUsername, JSON.stringify(tasks));
                loadTasks();
                bootstrap.Modal.getInstance(modalEl).hide();
            });
        }
    }

    // --- 9. PROJECTS LOGIC (UPDATED WITH STATUS) ---
    if (window.location.pathname.includes('projects.html')) {
        loadProjects();
        const searchInput = document.getElementById('searchProjectInput');
        if(searchInput) searchInput.addEventListener('keyup', (e) => loadProjects(e.target.value.toLowerCase()));

        const pForm = document.getElementById('projectForm');
        const modalEl = document.getElementById('projectModal');

        if (modalEl) {
            modalEl.addEventListener('hidden.bs.modal', () => {
                pForm.reset(); delete pForm.dataset.editingId;
                modalEl.querySelector('.modal-title').textContent = 'Create New Project';
            });
        }

        if(pForm) {
            pForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('projName').value;
                const subject = document.getElementById('projSubject').value;
                const date = document.getElementById('projDate').value;
                const priority = document.getElementById('projPriority').value;
                const status = document.getElementById('projStatus').value; // Ambil status dari form
                const editingId = pForm.dataset.editingId;
                
                let projects = JSON.parse(localStorage.getItem('projects_' + currentUsername)) || [];

                if (editingId) {
                    const index = projects.findIndex(p => p.id == editingId);
                    if (index > -1) projects[index] = { id: parseInt(editingId), name, subject, date, priority, status };
                } else {
                    projects.push({ id: Date.now(), name, subject, date, priority, status });
                }

                localStorage.setItem('projects_' + currentUsername, JSON.stringify(projects));
                loadProjects();
                bootstrap.Modal.getInstance(modalEl).hide();
            });
        }
    }
});

// --- HELPER FUNCTIONS ---
function getCurrentUser() { return localStorage.getItem('currentUsername') || 'guest'; }

function loadTasks(filter = '') {
    const user = getCurrentUser();
    let tasks = JSON.parse(localStorage.getItem('tasks_' + user)) || [];
    const tbody = document.getElementById('taskTableBody');
    if(!tbody) return;
    
    if(filter) tasks = tasks.filter(t => t.title.toLowerCase().includes(filter) || t.subject.toLowerCase().includes(filter));
    tbody.innerHTML = '';
    const today = new Date().toISOString().split('T')[0];

    if (tasks.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center p-4 text-muted">No tasks found. Add your first task!</td></tr>';
        return;
    }

    tasks.forEach(task => {
        let badge = task.status === 'Completed' ? 'bg-success' : (task.status === 'In Progress' ? 'bg-warning text-dark' : 'bg-danger');
        let dateClass = (task.date && task.date < today && task.status !== 'Completed') ? 'text-danger fw-bold' : '';
        let dateDisplay = task.date || '-';
        if (dateClass) dateDisplay += ' <i class="bi bi-exclamation-circle-fill" title="Overdue!"></i>';

        tbody.innerHTML += `
            <tr class="align-middle">
                <td><div class="fw-bold">${task.title}</div><small class="text-danger fw-bold">${task.subject || 'No Subject'}</small></td>
                <td class="${dateClass}">${dateDisplay}</td>
                <td><span class="badge rounded-pill ${badge}">${task.status}</span></td>
                <td class="text-end">
                    <button class="btn btn-outline-success btn-sm me-1" onclick="toggleTaskStatus(${task.id})"><i class="bi bi-check-lg"></i></button>
                    <button class="btn btn-outline-primary btn-sm me-1" onclick="editTask(${task.id})"><i class="bi bi-pencil-square"></i></button>
                    <button class="btn btn-outline-danger btn-sm" onclick="deleteTask(${task.id})"><i class="bi bi-trash"></i></button>
                </td>
            </tr>`;
    });
}

function loadProjects(filter = '') {
    const user = getCurrentUser();
    let projects = JSON.parse(localStorage.getItem('projects_' + user)) || [];
    const tbody = document.getElementById('projectTableBody');
    if(!tbody) return;
    
    if(filter) projects = projects.filter(p => p.name.toLowerCase().includes(filter) || p.subject.toLowerCase().includes(filter));
    tbody.innerHTML = '';
    const today = new Date().toISOString().split('T')[0];

    if (projects.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center p-4 text-muted">No projects found. Add your first project!</td></tr>';
        return;
    }

    projects.forEach(p => {
        let badge = p.priority === 'High' ? 'bg-danger' : (p.priority === 'Medium' ? 'bg-warning text-dark' : 'bg-info');
        
        // STATUS LOGIC
        const isCompleted = p.status === 'Completed';
        const rowClass = isCompleted ? 'project-completed' : '';
        const statusBadge = isCompleted ? '<span class="badge bg-success">Completed</span>' : '<span class="badge bg-secondary">Active</span>';
        
        // OVERDUE LOGIC
        let dateDisplay = p.date || '-';
        let dateClass = '';
        if (p.date && p.date < today && !isCompleted) {
            dateClass = 'text-danger fw-bold overdue-text';
            dateDisplay += ' <i class="bi bi-exclamation-circle-fill" title="Overdue!"></i>';
        }

        tbody.innerHTML += `
            <tr class="align-middle ${rowClass}">
                <td class="fw-bold text-danger">${p.name}</td>
                <td class="small text-muted fw-bold">${p.subject || '-'}</td>
                <td class="${dateClass}">${dateDisplay}</td>
                <td><span class="badge ${badge}">${p.priority}</span></td>
                <td>${statusBadge}</td>
                <td class="text-end">
                    <!-- BUTANG CHECKMARK -->
                    <button class="btn btn-outline-success btn-sm me-1" onclick="toggleProjectStatus(${p.id})" title="${isCompleted ? 'Mark Active' : 'Mark Complete'}"><i class="bi bi-check-lg"></i></button>
                    <button class="btn btn-outline-primary btn-sm me-1" onclick="editProject(${p.id})"><i class="bi bi-pencil-square"></i></button>
                    <button class="btn btn-outline-danger btn-sm" onclick="deleteProject(${p.id})"><i class="bi bi-trash"></i></button>
                </td>
            </tr>`;
    });
}

// --- ACTIONS ---
window.toggleTaskStatus = function(id) {
    const user = getCurrentUser();
    let tasks = JSON.parse(localStorage.getItem('tasks_' + user)) || [];
    const index = tasks.findIndex(t => t.id == id);
    if(index > -1) {
        tasks[index].status = tasks[index].status === 'Completed' ? 'Pending' : 'Completed';
        localStorage.setItem('tasks_' + user, JSON.stringify(tasks));
        loadTasks();
    }
}

// TOGGLE PROJECT STATUS
window.toggleProjectStatus = function(id) {
    const user = getCurrentUser();
    let projects = JSON.parse(localStorage.getItem('projects_' + user)) || [];
    const index = projects.findIndex(p => p.id == id);
    if(index > -1) {
        // Toggle antara 'Completed' dan 'Active'
        projects[index].status = projects[index].status === 'Completed' ? 'Active' : 'Completed';
        localStorage.setItem('projects_' + user, JSON.stringify(projects));
        loadProjects();
    }
}

window.deleteTask = function(id) { if(confirm('Delete?')) { const user = getCurrentUser(); let tasks = JSON.parse(localStorage.getItem('tasks_' + user)) || []; localStorage.setItem('tasks_' + user, JSON.stringify(tasks.filter(t => t.id != id))); loadTasks(); } }
window.deleteProject = function(id) { if(confirm('Delete?')) { const user = getCurrentUser(); let projs = JSON.parse(localStorage.getItem('projects_' + user)) || []; localStorage.setItem('projects_' + user, JSON.stringify(projs.filter(p => p.id != id))); loadProjects(); } }

window.editTask = function(id) {
    const user = getCurrentUser();
    const task = JSON.parse(localStorage.getItem('tasks_' + user)).find(t => t.id == id);
    if(task) {
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskSubject').value = task.subject;
        document.getElementById('taskDate').value = task.date;
        document.getElementById('taskStatus').value = task.status;
        document.getElementById('taskForm').dataset.editingId = task.id;
        new bootstrap.Modal(document.getElementById('taskModal')).show();
        document.querySelector('#taskModal .modal-title').textContent = 'Edit Task';
    }
}

window.editProject = function(id) {
    const user = getCurrentUser();
    const proj = JSON.parse(localStorage.getItem('projects_' + user)).find(p => p.id == id);
    if(proj) {
        document.getElementById('projName').value = proj.name;
        document.getElementById('projSubject').value = proj.subject;
        document.getElementById('projDate').value = proj.date;
        document.getElementById('projPriority').value = proj.priority;
        document.getElementById('projStatus').value = proj.status || 'Active'; // Load status
        document.getElementById('projectForm').dataset.editingId = proj.id;
        new bootstrap.Modal(document.getElementById('projectModal')).show();
        document.querySelector('#projectModal .modal-title').textContent = 'Edit Project';
    }
}