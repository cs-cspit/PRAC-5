     // Sample JSON data
        const eventsData = [
            {
                id: 1,
                title: "Tech Conference 2023",
                date: "2023-11-15",
                location: "Main Auditorium",
                description: "Annual technology conference featuring industry leaders and innovative startups.",
                category: "Technology"
            },
            {
                id: 2,
                title: "Career Fair",
                date: "2023-11-20",
                location: "Student Center",
                description: "Connect with top employers and explore internship and job opportunities.",
                category: "Career"
            },
            {
                id: 3,
                title: "Science Symposium",
                date: "2023-11-25",
                location: "Science Building",
                description: "Showcase of student research projects and presentations by faculty members.",
                category: "Academic"
            },
            {
                id: 4,
                title: "Cultural Festival",
                date: "2023-12-01",
                location: "University Grounds",
                description: "Celebrate diversity with food, music, and performances from around the world.",
                category: "Cultural"
            },
            {
                id: 5,
                title: "Hackathon",
                date: "2023-12-05",
                location: "Computer Lab",
                description: "48-hour coding competition to solve real-world problems with technology.",
                category: "Technology"
            },
            {
                id: 6,
                title: "Alumni Meet",
                date: "2023-12-10",
                location: "Alumni Hall",
                description: "Network with successful alumni and learn from their experiences.",
                category: "Networking"
            },
            {
                id: 7,
                title: "Art Exhibition",
                date: "2023-12-15",
                location: "Art Gallery",
                description: "Display of student artwork across various mediums and styles.",
                category: "Arts"
            },
            {
                id: 8,
                title: "Sports Tournament",
                date: "2023-12-20",
                location: "Sports Complex",
                description: "Inter-department sports competition with multiple games and activities.",
                category: "Sports"
            }
        ];

        const studentsData = [
            {
                id: 1,
                name: "Rudra Patel",
                major: "Computer Science",
                year: "Senior",
                bio: "Passionate about AI and machine learning. Currently working on a research project about neural networks.",
                interests: ["AI", "Machine Learning", "Data Science"],
                email: "alex.johnson@university.edu"
            },
            {
                id: 2,
                name: "Dharamsinh Dodiya",
                major: "Biology",
                year: "Junior",
                bio: "Interested in genetics and molecular biology. Hopes to pursue medical research after graduation.",
                interests: ["Genetics", "Research", "Medicine"],
                email: "maria.garcia@university.edu"
            },
            {
                id: 3,
                name: "Mayurdhwaj Raj",
                major: "Business Administration",
                year: "Sophomore",
                bio: "Entrepreneurial spirit with focus on sustainable business models. President of the Business Club.",
                interests: ["Entrepreneurship", "Sustainability", "Finance"],
                email: "david.chen@university.edu"
            },
            {
                id: 4,
                name: "Nand Patel",
                major: "Psychology",
                year: "Senior",
                bio: "Research assistant in cognitive psychology lab. Planning to pursue graduate studies in clinical psychology.",
                interests: ["Cognitive Psychology", "Research", "Mental Health"],
                email: "sophie.williams@university.edu"
            },
            {
                id: 5,
                name: "Rugnesh Vora",
                major: "Electrical Engineering",
                year: "Junior",
                bio: "Focused on renewable energy systems. Part of the university's solar car team.",
                interests: ["Renewable Energy", "Robotics", "IoT"],
                email: "ryan.patel@university.edu"
            },
            {
                id: 6,
                name: "Dixit Prajapati",
                major: "Graphic Design",
                year: "Sophomore",
                bio: "Creative designer with interest in UX/UI. Freelances for local businesses in her spare time.",
                interests: ["UX/UI", "Illustration", "Branding"],
                email: "emma.wilson@university.edu"
            },
            {
                id: 7,
                name: "Vansh Patel",
                major: "Economics",
                year: "Senior",
                bio: "Interested in economic policy and development. Editor of the university economics journal.",
                interests: ["Economic Policy", "Data Analysis", "Public Speaking"],
                email: "michael.brown@university.edu"
            },
            {
                id: 8,
                name: "Anuj Patel",
                major: "Environmental Science",
                year: "Junior",
                bio: "Active in campus sustainability initiatives. Conducting research on local water quality.",
                interests: ["Sustainability", "Conservation", "Climate Change"],
                email: "olivia.davis@university.edu"
            }
        ];

        // Pagination configuration
        const itemsPerPage = 3;
        let currentEventPage = 1;
        let currentStudentPage = 1;
        let filteredEvents = [...eventsData];
        let filteredStudents = [...studentsData];

        // DOM elements
        const eventsList = document.getElementById('eventsList');
        const studentsList = document.getElementById('studentsList');
        const eventPagination = document.getElementById('eventPagination');
        const studentPagination = document.getElementById('studentPagination');
        const eventSearch = document.getElementById('eventSearch');
        const eventSearchBtn = document.getElementById('eventSearchBtn');
        const studentSearch = document.getElementById('studentSearch');
        const studentSearchBtn = document.getElementById('studentSearchBtn');

        // Format date for display
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return new Date(dateString).toLocaleDateString(undefined, options);
        }

        // Get initials for avatar
        function getInitials(name) {
            return name.split(' ').map(part => part[0]).join('').toUpperCase();
        }

        // Display events with pagination
        function displayEvents(page = 1) {
            currentEventPage = page;
            const startIndex = (page - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const eventsToShow = filteredEvents.slice(startIndex, endIndex);
            
            eventsList.innerHTML = '';
            
            if (eventsToShow.length === 0) {
                eventsList.innerHTML = `
                    <div class="empty-state">
                        <i>📅</i>
                        <p>No events found</p>
                    </div>
                `;
                return;
            }
            
            eventsToShow.forEach(event => {
                const eventCard = document.createElement('div');
                eventCard.className = 'card event-card';
                eventCard.innerHTML = `
                    <h3 class="card-title">${event.title}</h3>
                    <div class="event-date">${formatDate(event.date)}</div>
                    <div class="event-location">
                        <i>📍</i> ${event.location}
                    </div>
                    <p class="event-description">${event.description}</p>
                    <div class="tags">
                        <span class="tag">${event.category}</span>
                    </div>
                `;
                eventsList.appendChild(eventCard);
            });
            
            updateEventPagination();
        }

        // Display students with pagination
        function displayStudents(page = 1) {
            currentStudentPage = page;
            const startIndex = (page - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const studentsToShow = filteredStudents.slice(startIndex, endIndex);
            
            studentsList.innerHTML = '';
            
            if (studentsToShow.length === 0) {
                studentsList.innerHTML = `
                    <div class="empty-state">
                        <i>👨‍🎓</i>
                        <p>No students found</p>
                    </div>
                `;
                return;
            }
            
            studentsToShow.forEach(student => {
                const studentCard = document.createElement('div');
                studentCard.className = 'card student-card';
                studentCard.innerHTML = `
                    <div class="student-avatar">${getInitials(student.name)}</div>
                    <div class="student-info">
                        <h3 class="card-title">${student.name}</h3>
                        <div class="student-major">${student.major}</div>
                        <div class="student-year">${student.year}</div>
                        <p class="student-bio">${student.bio}</p>
                        <div class="tags">
                            ${student.interests.map(interest => `<span class="tag">${interest}</span>`).join('')}
                        </div>
                    </div>
                `;
                studentsList.appendChild(studentCard);
            });
            
            updateStudentPagination();
        }

        // Update event pagination controls
        function updateEventPagination() {
            const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
            
            eventPagination.innerHTML = '';
            
            if (totalPages <= 1) return;
            
            const prevButton = document.createElement('button');
            prevButton.textContent = 'Previous';
            prevButton.disabled = currentEventPage === 1;
            prevButton.addEventListener('click', () => displayEvents(currentEventPage - 1));
            
            const nextButton = document.createElement('button');
            nextButton.textContent = 'Next';
            nextButton.disabled = currentEventPage === totalPages;
            nextButton.addEventListener('click', () => displayEvents(currentEventPage + 1));
            
            eventPagination.appendChild(prevButton);
            
            // Add page numbers
            for (let i = 1; i <= totalPages; i++) {
                const pageButton = document.createElement('button');
                pageButton.textContent = i;
                pageButton.disabled = i === currentEventPage;
                pageButton.addEventListener('click', () => displayEvents(i));
                eventPagination.appendChild(pageButton);
            }
            
            eventPagination.appendChild(nextButton);
        }

        // Update student pagination controls
        function updateStudentPagination() {
            const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
            
            studentPagination.innerHTML = '';
            
            if (totalPages <= 1) return;
            
            const prevButton = document.createElement('button');
            prevButton.textContent = 'Previous';
            prevButton.disabled = currentStudentPage === 1;
            prevButton.addEventListener('click', () => displayStudents(currentStudentPage - 1));
            
            const nextButton = document.createElement('button');
            nextButton.textContent = 'Next';
            nextButton.disabled = currentStudentPage === totalPages;
            nextButton.addEventListener('click', () => displayStudents(currentStudentPage + 1));
            
            studentPagination.appendChild(prevButton);
            
            // Add page numbers
            for (let i = 1; i <= totalPages; i++) {
                const pageButton = document.createElement('button');
                pageButton.textContent = i;
                pageButton.disabled = i === currentStudentPage;
                pageButton.addEventListener('click', () => displayStudents(i));
                studentPagination.appendChild(pageButton);
            }
            
            studentPagination.appendChild(nextButton);
        }

        // Filter events based on search
        function filterEvents() {
            const searchTerm = eventSearch.value.toLowerCase();
            
            if (searchTerm.trim() === '') {
                filteredEvents = [...eventsData];
            } else {
                filteredEvents = eventsData.filter(event => 
                    event.title.toLowerCase().includes(searchTerm) ||
                    event.description.toLowerCase().includes(searchTerm) ||
                    event.location.toLowerCase().includes(searchTerm) ||
                    event.category.toLowerCase().includes(searchTerm)
                );
            }
            
            displayEvents(1);
        }

        // Filter students based on search
        function filterStudents() {
            const searchTerm = studentSearch.value.toLowerCase();
            
            if (searchTerm.trim() === '') {
                filteredStudents = [...studentsData];
            } else {
                filteredStudents = studentsData.filter(student => 
                    student.name.toLowerCase().includes(searchTerm) ||
                    student.major.toLowerCase().includes(searchTerm) ||
                    student.bio.toLowerCase().includes(searchTerm) ||
                    student.interests.some(interest => interest.toLowerCase().includes(searchTerm))
                );
            }
            
            displayStudents(1);
        }

        // Initialize the dashboard
        function initDashboard() {
            displayEvents();
            displayStudents();
            
            // Add event listeners
            eventSearchBtn.addEventListener('click', filterEvents);
            eventSearch.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') filterEvents();
            });
            
            studentSearchBtn.addEventListener('click', filterStudents);
            studentSearch.addEventListener('keyup', (e) => {
                if (e.key === 'Enter') filterStudents();
            });
        }


        // Import footer functionality
// import './footer.js';
        // Start the application
        document.addEventListener('DOMContentLoaded', initDashboard);
        // Footer functionality
document.addEventListener('DOMContentLoaded', function() {
    // Newsletter subscription
    const subscribeBtn = document.querySelector('.subscribe-btn');
    if (subscribeBtn) {
        subscribeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const emailInput = this.parentElement.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (validateEmail(email)) {
                alert('Thank you for subscribing!');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
    
    // Email validation
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    // Smooth scroll for footer links
    const footerLinks = document.querySelectorAll('.footer-link');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            // Add your smooth scroll logic here
            console.log('Footer link clicked:', this.textContent);
        });
    });
});