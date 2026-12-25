
// ========================================
// BST COLLEGE FAQ CHATBOT
// Bosscoder School of Technology, Bengaluru
// ========================================

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const chatForm = document.getElementById("chatForm");
const clearBtn = document.getElementById("clearBtn");

// Official contact information
const contactInfo = {
    email: "admissions@bosscoderschool.com",
    phone: "+91 70424 50115",
    address: "Ground Floor, Tower C, Sattva Global City, Mysore Road, RV Vidyaniketan, Rajarajeshwari Nagar, Bengaluru, Karnataka 560059",
    website: "https://www.bosscoderacademy.com/school-of-technology"
};

// ========================================
// 1. KNOWLEDGE BASE
// ========================================

const knowledgeBase = [

    // COLLEGE INFORMATION

    {
        keywords: ["about bst", "about college", "what is bst",
                   "college information", "bosscoder school",
                   "tell me about bst", "college introduction"],

        answer: `
        <strong>About Bosscoder School of Technology</strong><br><br>
        Bosscoder School of Technology (BST) is an
        industry-integrated technology college located in Bengaluru.

        Its learning approach focuses on:
        <ul>
            <li>Practical and project-based learning.</li>
            <li>Computer Science and Artificial Intelligence.</li>
            <li>Industry mentorship.</li>
            <li>Real-world engineering projects.</li>
            <li>Technical and professional development.</li>
        </ul>
        Official website:
        <a href="${contactInfo.website}" target="_blank">Visit BST Website</a>
        `
    },

    {
        keywords: ["course duration", "how many years",
                   "four years", "4 years", "duration of course"],

        answer: `
        <strong>Course Duration</strong><br><br>
        BST offers a four-year undergraduate B.Tech pathway
        in Computer Science and Artificial Intelligence.
        `
    },

    {
        keywords: ["degree", "university", "svyasa",
                   "degree certificate", "btech degree"],

        answer: `
        <strong>Degree Information</strong><br><br>
        BST's B.Tech degree pathway in Computer Science and AI
        is through S-VYASA University, Bengaluru.

        For official degree documentation, recognition details
        and applicable academic regulations, contact the admissions office.
        `
    },

    {
        keywords: ["location", "address", "where is bst",
                   "college location", "college address",
                   "how to reach bst"],

        answer: `
        <strong>BST Campus Address</strong><br><br>
        ${contactInfo.address}<br><br>
        You can find the campus using
        <a href="https://www.google.com/maps/search/?api=1&query=Sattva+Global+City+Bengaluru"
        target="_blank">Google Maps</a>.
        `
    },

    {
        keywords: ["contact", "phone number", "mobile number",
                   "contact number", "college email"],

        answer: `
        <strong>BST Contact Details</strong>
        <ul>
            <li>Phone: ${contactInfo.phone}</li>
            <li>Email: <a href="mailto:${contactInfo.email}">
            ${contactInfo.email}</a></li>
            <li>Website:
            <a href="${contactInfo.website}" target="_blank">
            Official BST Website</a></li>
        </ul>
        `
    },

    // COURSES AND CURRICULUM

    {
        keywords: ["course", "courses", "program",
                   "programmes", "btech", "branch",
                   "branches", "which course"],

        answer: `
        <strong>BST Academic Programme</strong><br><br>
        BST offers a four-year undergraduate programme in
        <strong>B.Tech in Computer Science and Artificial Intelligence.</strong>
        <br><br>
        The degree pathway is through S-VYASA University, Bengaluru.
        `
    },

    {
        keywords: ["curriculum", "syllabus", "subjects",
                   "first year subjects", "what we study"],

        answer: `
        <strong>BST Curriculum</strong><br><br>
        The published Year 1 curriculum includes:
        <ul>
            <li>Java Programming</li>
            <li>Data Structures and Algorithms</li>
            <li>Git and GitHub</li>
            <li>Terminal</li>
            <li>HTML and CSS</li>
            <li>JavaScript</li>
            <li>React.js and TypeScript</li>
            <li>Python</li>
            <li>Probability and Statistics</li>
            <li>AI and Prompt Engineering</li>
        </ul>
        The programme also includes hands-on projects.
        `
    },

    {
        keywords: ["java", "programming language",
                   "coding languages", "coding"],

        answer: `
        <strong>Programming at BST</strong><br><br>
        The published curriculum includes Java, Python,
        JavaScript and other web development technologies.
        Students also work on programming and practical projects.
        `
    },

    {
        keywords: ["project", "projects", "practical learning",
                   "hands on", "real world projects"],

        answer: `
        <strong>Project-Based Learning</strong><br><br>
        BST focuses on learning through practical projects.

        Examples shown in the curriculum include:
        <ul>
            <li>Interactive games.</li>
            <li>AI-powered applications.</li>
            <li>Personal assistant AI agents.</li>
            <li>Social media applications.</li>
            <li>Web development projects.</li>
        </ul>
        `
    },

    {
        keywords: ["artificial intelligence", "ai course",
                   "machine learning", "ai subjects"],

        answer: `
        <strong>Artificial Intelligence at BST</strong><br><br>
        The undergraduate programme combines Computer Science
        with Artificial Intelligence.

        Its published learning areas include Python,
        AI agents, LLM APIs and prompt engineering.
        `
    },

    // ADMISSION

    {
        keywords: ["admission", "admissions", "apply",
                   "how to join", "join bst", "enrollment"],

        answer: `
        <strong>BST Admission Process</strong>
        <ul>
            <li>Visit the official BST website.</li>
            <li>Explore the undergraduate programme.</li>
            <li>Register for the BSAT admission process.</li>
            <li>Follow the official selection instructions.</li>
        </ul>
        <a href="${contactInfo.website}" target="_blank">
        Visit Official Admission Website</a><br><br>
        For current admission requirements, contact the admissions team.
        `
    },

    {
        keywords: ["bsat", "admission test",
                   "entrance test", "scholastic admission test"],

        answer: `
        <strong>BSAT</strong><br><br>
        BSAT stands for Bosscoder Scholastic Admission Test.
        It is part of BST's admission process.

        For the current test pattern, eligibility,
        dates and registration details, visit the official website.
        `
    },

    {
        keywords: ["eligibility", "eligible", "qualification",
                   "12th marks", "minimum marks"],

        answer: `
        <strong>Admission Eligibility</strong><br><br>
        Exact eligibility requirements and accepted qualifications
        should be confirmed with the BST admissions team.

        Email: <a href="mailto:${contactInfo.email}">
        ${contactInfo.email}</a>
        `
    },

    {
        keywords: ["document", "documents", "required documents",
                   "admission documents"],

        answer: `
        <strong>Admission Documents</strong><br><br>
        Please ask the admissions team for the current official
        document checklist. Requirements may depend on your
        admission category and academic qualifications.
        `
    },

    {
        keywords: ["fee", "fees", "tuition fee",
                   "college fee", "fee structure", "payment"],

        answer: `
        <strong>BST Fee Information</strong><br><br>
        For the latest tuition fees, payment schedule,
        hostel charges and refund policy, contact the
        admissions team directly.

        <a href="mailto:${contactInfo.email}">
        ${contactInfo.email}</a>
        `
    },

    {
        keywords: ["scholarship", "scholarships",
                   "financial aid", "fee concession"],

        answer: `
        <strong>Scholarship Information</strong><br><br>
        For current merit-based or need-based scholarship
        opportunities, eligibility and application details,
        contact the BST admissions office.
        `
    },

    // ACADEMIC INFORMATION

    {
        keywords: ["class timing", "class timings",
                   "lecture timing", "college timing",
                   "daily schedule", "timetable"],

        answer: `
        <strong>Class Timings</strong><br><br>
        Exact daily class timings and batch schedules are
        not confirmed in the public information available.

        Please check your official timetable or contact
        the academic administration office.
        `
    },

    {
        keywords: ["exam", "exams", "examination",
                   "exam date", "exam schedule"],

        answer: `
        <strong>Examination Information</strong><br><br>
        For examination dates, exam registration,
        internal assessments and examination rules,
        contact the academic administration office.
        `
    },

    {
        keywords: ["attendance", "attendance policy",
                   "attendance percentage", "attendance rule"],

        answer: `
        <strong>Attendance Policy</strong><br><br>
        Please contact the academic administration office
        for the current official attendance requirements.
        `
    },

    {
        keywords: ["holiday", "holidays", "vacation",
                   "academic calendar", "semester calendar"],

        answer: `
        <strong>Academic Calendar</strong><br><br>
        For confirmed holidays, semester dates, events
        and academic deadlines, refer to the official
        academic calendar or contact the administration office.
        `
    },

    {
        keywords: ["faculty", "professor", "teacher",
                   "faculty members", "teachers"],

        answer: `
        <strong>Faculty Information</strong><br><br>
        BST's programme features industry professionals
        and experienced technical mentors.

        For the current faculty list, designations and
        official contact details, contact the college administration.
        `
    },

    {
        keywords: ["hod", "head of department",
                   "hod contact", "hod office"],

        answer: `
        <strong>HOD Information</strong><br><br>
        Please contact the academic administration office
        for the current department head and office details.
        `
    },

    // CAMPUS FACILITIES

    {
        keywords: ["facility", "facilities",
                   "campus facilities", "campus"],

        answer: `
        <strong>BST Campus Facilities</strong>
        <ul>
            <li>Classrooms</li>
            <li>Library</li>
            <li>Cafeteria / Cafe</li>
            <li>Sports ground</li>
            <li>Innovation Hub</li>
            <li>Hostel and accommodation areas</li>
            <li>Common areas</li>
            <li>Seminar spaces</li>
        </ul>
        These facilities are featured in BST's campus information.
        `
    },

    {
        keywords: ["library", "books", "reading room",
                   "library facility"],

        answer: `
        <strong>Library</strong><br><br>
        BST's campus information features a library facility
        for students.

        For library timings, book availability and borrowing
        rules, contact the campus administration.
        `
    },

    {
        keywords: ["hostel", "accommodation",
                   "hostel room", "residential"],

        answer: `
        <strong>Hostel Facilities</strong><br><br>
        Hostel and accommodation spaces are featured
        in BST's campus information.

        For room availability, charges, rules and allocation,
        contact the admissions or hostel administration team.
        `
    },

    {
        keywords: ["cafeteria", "cafe", "canteen",
                   "food", "food facility"],

        answer: `
        <strong>Campus Cafeteria</strong><br><br>
        A cafe / cafeteria facility is featured in the BST
        campus information.

        For menu, prices and opening hours, check with
        the campus cafeteria staff.
        `
    },

    {
        keywords: ["sports", "sports ground",
                   "playground", "games"],

        answer: `
        <strong>Sports Facilities</strong><br><br>
        A sports ground is featured in BST's campus information.

        For available sports, equipment and activity schedules,
        contact the campus administration.
        `
    },

    {
        keywords: ["innovation hub", "innovation lab",
                   "startup studio", "startup"],

        answer: `
        <strong>Innovation Hub and Startup Studio</strong><br><br>
        BST promotes innovation, project development
        and startup-oriented activities.

        Students can explore practical problem-solving
        and prototype-building opportunities.
        `
    },

    {
        keywords: ["wifi", "wi-fi", "internet",
                   "wifi password", "internet access"],

        answer: `
        <strong>Campus Wi-Fi</strong><br><br>
        For Wi-Fi availability, login credentials and
        connection support, contact the campus IT support team.
        `
    },

    {
        keywords: ["computer lab", "laboratory",
                   "lab", "computer facilities"],

        answer: `
        <strong>Laboratory Information</strong><br><br>
        For specific computer lab availability, equipment,
        timings and access permissions, contact the
        academic administration team.
        `
    },

    // STUDENT SERVICES

    {
        keywords: ["bonafide", "bonafide certificate",
                   "student certificate"],

        answer: `
        <strong>Bonafide Certificate</strong><br><br>
        Contact the college administration office for
        the application process, required documents
        and certificate collection.
        `
    },

    {
        keywords: ["id card", "identity card",
                   "student id", "lost id"],

        answer: `
        <strong>Student ID Card</strong><br><br>
        For new ID cards, lost cards or corrections,
        contact the student administration office.
        `
    },

    {
        keywords: ["leave", "leave application",
                   "absence", "sick leave"],

        answer: `
        <strong>Leave Application</strong><br><br>
        Contact your academic coordinator or administration
        team for the official leave application procedure.
        `
    },

    {
        keywords: ["placement", "placements",
                   "career", "job opportunities"],

        answer: `
        <strong>Career and Placement Support</strong><br><br>
        BST's programme highlights industry-oriented
        learning, mentorship and career preparation.

        For current placement statistics, eligibility,
        company participation and placement policies,
        refer to the official placement information.
        `
    },

    {
        keywords: ["internship", "internships",
                   "industry internship"],

        answer: `
        <strong>Internship Opportunities</strong><br><br>
        BST highlights industry exposure and internship
        opportunities as part of its learning approach.

        For current internship schedules and eligibility,
        contact the academic or career support team.
        `
    },

    {
        keywords: ["club", "clubs", "student activities",
                   "events", "cultural activities",
                   "hackathon", "protothon"],

        answer: `
        <strong>Student Activities</strong><br><br>
        BST campus life includes student activities,
        events, hackathons and collaborative learning experiences.

        For upcoming events and club registration,
        check official campus announcements.
        `
    },

    {
        keywords: ["transport", "bus", "parking",
                   "college transport"],

        answer: `
        <strong>Transport and Parking</strong><br><br>
        BST's campus information features a parking area.

        For transport routes, bus availability and parking
        rules, contact the campus administration.
        `
    },

    {
        keywords: ["medical", "health", "doctor",
                   "medical room", "emergency"],

        answer: `
        <strong>Medical Assistance</strong><br><br>
        For campus medical facilities and emergency
        procedures, contact the campus administration
        or campus security immediately.
        `
    },

    {
        keywords: ["grievance", "complaint",
                   "complaint cell", "ragging",
                   "anti ragging"],

        answer: `
        <strong>Student Support and Complaints</strong><br><br>
        For complaints, student grievances or anti-ragging
        concerns, contact the college administration
        and ask for the appropriate official committee.
        `
    },

    // CONTACT AND HELP

    {
        keywords: ["helpdesk", "help desk",
                   "support", "administrative office"],

        answer: `
        <strong>BST Help and Support</strong>
        <ul>
            <li>Phone: ${contactInfo.phone}</li>
            <li>Email: <a href="mailto:${contactInfo.email}">
            ${contactInfo.email}</a></li>
        </ul>
        `
    },

    {
        keywords: ["thank you", "thanks", "thank"],
        answer: `
        You're welcome! 😊<br><br>
        Happy to help you with your BST-related questions.
        `
    },

    {
        keywords: ["hello", "hi", "hey", "good morning",
                   "good afternoon", "good evening"],

        answer: `
        Hello! 👋 Welcome to BST FAQ Assistant.

        How can I help you today?
        You can ask me about admissions, courses,
        campus facilities and student services.
        `
    }

];


// ========================================
// 2. ADD MESSAGE TO CHAT
// ========================================

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", sender);

    if (sender === "bot") {
        messageDiv.innerHTML = message;
    } else {
        messageDiv.textContent = message;
    }

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}


// ========================================
// 3. NORMALIZE USER QUESTION
// ========================================

function normalizeText(text) {

    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

}


// ========================================
// 4. FIND ANSWER USING KEYWORDS
// ========================================

function findAnswer(question) {

    const normalizedQuestion = normalizeText(question);

    let bestAnswer = null;
    let highestScore = 0;

    const words = normalizedQuestion.split(" ");

    for (const item of knowledgeBase) {

        let score = 0;

        for (const keyword of item.keywords) {

            const normalizedKeyword = normalizeText(keyword);

            // Exact phrase matching
            if (normalizedQuestion.includes(normalizedKeyword)) {

                score += normalizedKeyword.split(" ").length * 3;

            } else {

                // Partial word matching
                const keywordWords = normalizedKeyword.split(" ");

                for (const keywordWord of keywordWords) {

                    if (keywordWord.length > 2 &&
                        words.includes(keywordWord)) {

                        score += 1;

                    }

                }

            }

        }

        if (score > highestScore) {

            highestScore = score;
            bestAnswer = item.answer;

        }

    }

    return bestAnswer;

}


// ========================================
// 5. FALLBACK RESPONSE
// ========================================

function fallbackResponse() {

    return `
        Sorry! I couldn't find the exact information
        in the BST FAQ knowledge base. 😊

        <br><br>

        Please contact the BST team:

        <ul>
            <li>Phone: ${contactInfo.phone}</li>
            <li>Email:
            <a href="mailto:${contactInfo.email}">
            ${contactInfo.email}</a></li>
        </ul>

        <br>

        You can ask me about:

        <ul>
            <li>College Information</li>
            <li>Courses and Admissions</li>
            <li>Fees and Scholarships</li>
            <li>Academic Information</li>
            <li>Campus Facilities</li>
            <li>Hostel and Student Services</li>
            <li>Placements and Internships</li>
        </ul>
    `;

}


// ========================================
// 6. TYPING INDICATOR
// ========================================

function showTyping() {

    const typing = document.createElement("div");

    typing.classList.add("typing");
    typing.id = "typingIndicator";

    typing.textContent = "BST Assistant is typing...";

    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;

}


function removeTyping() {

    const typing = document.getElementById("typingIndicator");

    if (typing) {
        typing.remove();
    }

}


// ========================================
// 7. SEND MESSAGE
// ========================================

let replyTimer = null;

function sendMessage(question) {

    const text = question.trim();

    if (!text) return;

    // Prevent overlapping replies
    if (replyTimer !== null) {
        clearTimeout(replyTimer);
        removeTyping();
        replyTimer = null;
    }

    addMessage(text, "user");

    userInput.value = "";

    showTyping();

    replyTimer = setTimeout(() => {

        removeTyping();

        const answer = findAnswer(text);

        if (answer) {
            addMessage(answer, "bot");
        } else {
            addMessage(fallbackResponse(), "bot");
        }

        replyTimer = null;

    }, 500);

}


// ========================================
// 8. FORM SUBMISSION
// ========================================

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    sendMessage(userInput.value);

});


// ========================================
// 9. QUICK REPLY BUTTONS
// ========================================

document.querySelectorAll(".quick-replies button")
    .forEach(button => {

        button.addEventListener("click", function() {

            const question = this.dataset.question;

            sendMessage(question);

        });

    });


// ========================================
// 10. CLEAR CHAT
// ========================================

clearBtn.addEventListener("click", function() {

    if (replyTimer !== null) {
        clearTimeout(replyTimer);
        replyTimer = null;
    }

    removeTyping();

    chatBox.innerHTML = "";

    addMessage(`
        <strong>Welcome back to BST FAQ Assistant! 👋</strong>
        <br><br>
        Your chat has been cleared.
        <br><br>
        What would you like to know about
        Bosscoder School of Technology?
    `, "bot");

});


// ========================================
// 11. FOCUS INPUT ON PAGE LOAD
// ========================================

userInput.focus();

