let users = JSON.parse(localStorage.getItem("users")) || [];

let newAccount = {
    name: "",
    email: "",
    password: ""
};

let resetAccount = null;

let loggedInUser = null;

let dashboardData = null;

let currentTaskFilter = "all";


/* =========================
   ACCOUNT VALIDATION
========================= */

function checkPassword(password) {

    if (password.length < 6) {
        return "Password must be at least 6 characters.";
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
        return "Password must contain at least one symbol.";
    }

    return null;
}


function checkName(name) {

    if (name.length > 24) {
        return "Name must be 24 characters or less.";
    }

    return null;
}


function checkGmail(email) {

    if (email !== email.toLowerCase()) {
        return "Gmail must use lowercase letters only.";
    }

    if (!email.endsWith("@gmail.com")) {
        return "Gmail must end with @gmail.com.";
    }

    if (!/^[a-z0-9._%+-]+@gmail\.com$/.test(email)) {
        return "Please enter a valid lowercase Gmail address.";
    }

    return null;
}


/* =========================
   PASSWORD VISIBILITY
========================= */

function togglePassword(inputId, button) {

    const input = document.getElementById(inputId);

    if (!input) return;

    if (input.type === "password") {

        input.type = "text";

        button.textContent = "🙈";
        button.setAttribute("aria-label", "Hide password");

    } else {

        input.type = "password";

        button.textContent = "👁";
        button.setAttribute("aria-label", "Show password");

    }

}


/* =========================
   AUTH SCREEN SWITCHING
========================= */

function hideAuthBoxes() {

    [
        "loginBox",
        "signupBox",
        "confirmBox",
        "resetBox",
        "newPasswordBox"
    ].forEach(id => {

        const el = document.getElementById(id);

        if (el) {
            el.classList.add("hidden");
        }

    });

}


function showLogin() {

    hideAuthBoxes();

    document.getElementById("loginBox")?.classList.remove("hidden");

    const message = document.getElementById("loginMessage");

    if (message) {
        message.textContent = "";
    }

}


function showSignup() {

    hideAuthBoxes();

    document.getElementById("signupBox")?.classList.remove("hidden");

    const message = document.getElementById("signupMessage");

    if (message) {
        message.textContent = "";
    }

}


function showConfirmPassword() {

    hideAuthBoxes();

    document.getElementById("confirmBox")?.classList.remove("hidden");

    const message = document.getElementById("confirmMessage");

    if (message) {
        message.textContent = "";
    }

}


function showResetPassword() {

    hideAuthBoxes();

    document.getElementById("resetBox")?.classList.remove("hidden");

    const name = document.getElementById("resetName");
    const email = document.getElementById("resetEmail");

    if (name) {
        name.value = "";
    }

    if (email) {
        email.value = "";
    }

}


function showNewPassword() {

    hideAuthBoxes();

    document.getElementById("newPasswordBox")?.classList.remove("hidden");

}


function backToSignup() {

    showSignup();

}


/* =========================
   SIGN UP
========================= */

document.getElementById("signupForm")?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("signupName").value.trim();

        const email =
            document.getElementById("signupEmail").value.trim();

        const password =
            document.getElementById("signupPassword").value;

        const message =
            document.getElementById("signupMessage");


        const nameError =
            checkName(name);

        if (nameError) {

            message.textContent = nameError;
            message.style.color = "red";

            return;
        }


        const gmailError =
            checkGmail(email);

        if (gmailError) {

            message.textContent = gmailError;
            message.style.color = "red";

            return;
        }


        const passwordError =
            checkPassword(password);

        if (passwordError) {

            message.textContent = passwordError;
            message.style.color = "red";

            return;
        }


        if (users.some(user => user.email === email)) {

            message.textContent =
                "An account with this Gmail already exists.";

            message.style.color = "red";

            return;
        }


        newAccount = {
            name,
            email,
            password
        };

        showConfirmPassword();

    }
);


/* =========================
   CONFIRM SIGN UP
========================= */

document.getElementById("confirmForm")?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const message =
            document.getElementById("confirmMessage");


        if (confirmPassword !== newAccount.password) {

            message.textContent =
                "Passwords do not match.";

            message.style.color = "red";

            return;
        }


        users.push({

            name: newAccount.name,
            email: newAccount.email,
            password: newAccount.password

        });


        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        message.textContent =
            "Account created successfully!";

        message.style.color = "green";


        setTimeout(() => {

            const savedName =
                newAccount.name;

            const savedEmail =
                newAccount.email;


            document.getElementById(
                "signupForm"
            )?.reset();


            document.getElementById(
                "confirmForm"
            )?.reset();


            showLogin();


            const loginName =
                document.getElementById("loginName");

            const loginEmail =
                document.getElementById("loginEmail");


            if (loginName) {
                loginName.value = savedName;
            }


            if (loginEmail) {
                loginEmail.value = savedEmail;
            }


            newAccount = {
                name: "",
                email: "",
                password: ""
            };


        }, 900);

    }
);


/* =========================
   LOGIN
========================= */

document.getElementById("loginForm")?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById("loginName").value.trim();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        const message =
            document.getElementById("loginMessage");


        const user =
            users.find(
                item =>
                    item.name.toLowerCase() === name.toLowerCase() &&
                    item.email === email &&
                    item.password === password
            );


        if (!user) {

            message.textContent =
                "Incorrect name, Gmail, or password.";

            message.style.color = "red";

            return;
        }


        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );


        window.location.href =
            "dashboard.html";

    }
);


/* =========================
   RESET PASSWORD
========================= */

document.getElementById("resetVerifyForm")?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById("resetName").value.trim();

        const email =
            document.getElementById("resetEmail").value.trim();

        const message =
            document.getElementById("resetMessage");


        const nameError =
            checkName(name);

        if (nameError) {

            message.textContent = nameError;
            message.style.color = "red";

            return;
        }


        const gmailError =
            checkGmail(email);

        if (gmailError) {

            message.textContent = gmailError;
            message.style.color = "red";

            return;
        }


        const user =
            users.find(
                user =>
                    user.name.toLowerCase() === name.toLowerCase() &&
                    user.email === email
            );


        if (!user) {

            message.textContent =
                "No account was found with that name and Gmail.";

            message.style.color = "red";

            return;
        }


        resetAccount = user;

        showNewPassword();

    }
);


document.getElementById("newPasswordForm")?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const newPassword =
            document.getElementById("newPassword").value;

        const confirmPassword =
            document.getElementById("newPasswordConfirm").value;

        const message =
            document.getElementById("newPasswordMessage");


        const passwordError =
            checkPassword(newPassword);


        if (passwordError) {

            message.textContent =
                passwordError;

            message.style.color =
                "red";

            return;
        }


        if (newPassword !== confirmPassword) {

            message.textContent =
                "Passwords do not match.";

            message.style.color =
                "red";

            return;
        }


        const index =
            users.findIndex(
                user =>
                    user.email === resetAccount.email
            );


        if (index === -1) {

            message.textContent =
                "Something went wrong. Please try again.";

            message.style.color =
                "red";

            return;
        }


        users[index].password =
            newPassword;


        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );


        message.textContent =
            "Password changed successfully!";

        message.style.color =
            "green";


        setTimeout(() => {

            resetAccount = null;

            document.getElementById(
                "newPasswordForm"
            )?.reset();

            showLogin();

        }, 900);

    }
);


/* =========================
   DASHBOARD DATA
========================= */

function getDashboardKey() {

    if (!loggedInUser) {
        return null;
    }

    return "taskflowDashboard_" +
        loggedInUser.email;

}


function loadDashboardData() {

    const key =
        getDashboardKey();

    if (!key) return;


    const saved =
        localStorage.getItem(key);


    if (saved) {

        try {

            dashboardData =
                JSON.parse(saved);

        } catch {

            dashboardData = null;

        }

    }


    if (!dashboardData) {

        dashboardData = {

            tasks: [],

            school: [],

            payments: [],

            savings: 0,

            savingsGoal: 1000,

            profileName: loggedInUser.name,

            profilePicture: ""

        };

    }


    dashboardData.tasks ||=
        [];

    dashboardData.school ||=
        [];

    dashboardData.payments ||=
        [];

    dashboardData.savings ||=
        0;

    dashboardData.savingsGoal ||=
        1000;

    dashboardData.profileName ||=
        loggedInUser.name;

    dashboardData.profilePicture ||=
        "";

}


function saveDashboardData() {

    const key =
        getDashboardKey();

    if (!key || !dashboardData) {
        return;
    }


    localStorage.setItem(
        key,
        JSON.stringify(dashboardData)
    );

}


/* =========================
   SECTION SWITCHING
========================= */

function showSection(section) {

    const sections = [
        "dashboard",
        "tasks",
        "school",
        "payments",
        "savings",
        "settings",
        "profile"
    ];


    sections.forEach(name => {

        const element =
            document.getElementById(
                name + "Section"
            );


        if (element) {

            element.classList.toggle(
                "hidden-section",
                name !== section
            );

        }

    });


    document.querySelectorAll(
        ".nav-button"
    ).forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.section === section
        );

    });


    const titles = {

        dashboard: [
            "Dashboard",
            "Your school, tasks, payments and savings in one place."
        ],

        tasks: [
            "My Tasks",
            "Keep track of everything you need to finish."
        ],

        school: [
            "School Activities",
            "Track classes, projects, exams and deadlines."
        ],

        payments: [
            "Payments",
            "Keep your school-related payments organized."
        ],

        savings: [
            "My Savings",
            "Track your progress toward your savings goal."
        ],

        settings: [
            "Settings",
            "Personalize your TaskFlow experience."
        ],

        profile: [
            "My Profile",
            "Manage your TaskFlow profile."
        ]

    };


    const title =
        titles[section];


    if (title) {

        const pageTitle =
            document.getElementById("pageTitle");

        const pageSubtitle =
            document.getElementById("pageSubtitle");


        if (pageTitle) {
            pageTitle.textContent =
                title[0];
        }


        if (pageSubtitle) {
            pageSubtitle.textContent =
                title[1];
        }

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   USER HEADER
========================= */

function updateUserHeader() {

    if (!loggedInUser || !dashboardData) {
        return;
    }


    const name =
        dashboardData.profileName ||
        loggedInUser.name ||
        "User";


    const email =
        loggedInUser.email ||
        "user@gmail.com";


    const firstLetter =
        name.charAt(0).toUpperCase() ||
        "U";


    const topUserName =
        document.getElementById("topUserName");

    const topUserEmail =
        document.getElementById("topUserEmail");

    const welcomeName =
        document.getElementById("welcomeName");


    if (topUserName) {
        topUserName.textContent =
            name;
    }


    if (topUserEmail) {
        topUserEmail.textContent =
            email;
    }


    if (welcomeName) {
        welcomeName.textContent =
            "Welcome back, " + name + "!";
    }


    const profileDisplayName =
        document.getElementById(
            "profileDisplayName"
        );


    const profileDisplayEmail =
        document.getElementById(
            "profileDisplayEmail"
        );


    const profileName =
        document.getElementById(
            "profileName"
        );


    if (profileDisplayName) {
        profileDisplayName.textContent =
            name;
    }


    if (profileDisplayEmail) {
        profileDisplayEmail.textContent =
            email;
    }


    if (profileName &&
        document.activeElement !== profileName) {

        profileName.value =
            name;

    }


    /* SETTINGS PROFILE */

    const settingsName =
        document.getElementById(
            "settingsProfileName"
        );


    const settingsEmail =
        document.getElementById(
            "settingsProfileEmail"
        );


    if (settingsName) {
        settingsName.textContent =
            name;
    }


    if (settingsEmail) {
        settingsEmail.textContent =
            email;
    }


    /* AVATARS */

    const avatars = [

        document.getElementById("topAvatar"),
        document.getElementById("profileAvatar"),
        document.getElementById("settingsAvatar")

    ];


    avatars.forEach(avatar => {

        if (!avatar) return;


        if (dashboardData.profilePicture) {

            avatar.innerHTML =
                "<img src=\"" +
                dashboardData.profilePicture +
                "\" alt=\"Profile picture\">";

        } else {

            avatar.textContent =
                firstLetter;

        }

    });

}


/* =========================
   SUMMARY
========================= */

function updateSummary() {

    if (!dashboardData) {
        return;
    }


    const pending =
        dashboardData.tasks.filter(
            task => !task.completed
        ).length;


    const completed =
        dashboardData.tasks.filter(
            task => task.completed
        ).length;


    const school =
        dashboardData.school.length;


    const unpaid =
        dashboardData.payments.filter(
            payment => !payment.paid
        ).length;


    const pendingElement =
        document.getElementById(
            "pendingTasksCount"
        );


    const completedElement =
        document.getElementById(
            "completedTasksCount"
        );


    const schoolElement =
        document.getElementById(
            "schoolCount"
        );


    const unpaidElement =
        document.getElementById(
            "unpaidPaymentsCount"
        );


    if (pendingElement) {
        pendingElement.textContent =
            pending;
    }


    if (completedElement) {
        completedElement.textContent =
            completed;
    }


    if (schoolElement) {
        schoolElement.textContent =
            school;
    }


    if (unpaidElement) {
        unpaidElement.textContent =
            unpaid;
    }

}


/* =========================
   DATE FORMAT
========================= */

function formatDate(dateString) {

    if (!dateString) {
        return "No date";
    }


    const date =
        new Date(dateString + "T00:00:00");


    if (Number.isNaN(date.getTime())) {
        return dateString;
    }


    return date.toLocaleDateString(
        undefined,
        {
            month: "short",
            day: "numeric",
            year: "numeric"
        }
    );

}


/* =========================
   TODAY'S TASKS
========================= */

function renderTodayTasks() {

    const container =
        document.getElementById(
            "todayTasks"
        );


    if (!container || !dashboardData) {
        return;
    }


    const today =
        new Date();


    const todayString =
        today.toISOString().split("T")[0];


    const tasks =
        dashboardData.tasks.filter(
            task =>
                task.date === todayString
        );


    if (!tasks.length) {

        container.innerHTML =
            `<div class="empty-state">
                No tasks scheduled for today.
            </div>`;

        return;
    }


    container.innerHTML =
        tasks.map(task => {

            return `
                <div class="list-item">

                    <div class="list-item-left">

                        <div>
                            <h3>
                                ${escapeHtml(task.title)}
                            </h3>

                            <p>
                                ${escapeHtml(task.priority)}
                            </p>
                        </div>

                    </div>

                    <span>
                        ${task.completed ? "✅" : "⏳"}
                    </span>

                </div>
            `;

        }).join("");

}


/* =========================
   UPCOMING
========================= */

function renderUpcoming() {

    const container =
        document.getElementById(
            "upcomingItems"
        );


    if (!container || !dashboardData) {
        return;
    }


    const items = [

        ...dashboardData.school.map(item => ({
            ...item,
            type: "school"
        })),

        ...dashboardData.tasks
            .filter(task => !task.completed)
            .map(item => ({
                ...item,
                type: "task"
            }))

    ];


    items.sort(
        (a,b) =>
            (a.date || "").localeCompare(
                b.date || ""
            )
    );


    const upcoming =
        items.slice(0,5);


    if (!upcoming.length) {

        container.innerHTML =
            `<div class="empty-state">
                Nothing upcoming right now.
            </div>`;

        return;
    }


    container.innerHTML =
        upcoming.map(item => {

            return `
                <div class="list-item">

                    <div>

                        <h3>
                            ${escapeHtml(item.title)}
                        </h3>

                        <p>
                            ${item.type === "school"
                                ? "📚 School"
                                : "✅ Task"}
                            ·
                            ${formatDate(item.date)}
                        </p>

                    </div>

                </div>
            `;

        }).join("");

}


/* =========================
   PAYMENT OVERVIEW
========================= */

function renderPaymentOverview() {

    const container =
        document.getElementById(
            "paymentOverview"
        );


    if (!container || !dashboardData) {
        return;
    }


    const payments =
        dashboardData.payments
            .slice()
            .sort(
                (a,b) =>
                    (a.date || "").localeCompare(
                        b.date || ""
                    )
            )
            .slice(0,5);


    if (!payments.length) {

        container.innerHTML =
            `<div class="empty-state">
                No payments added yet.
            </div>`;

        return;
    }


    container.innerHTML =
        payments.map(payment => {

            return `
                <div class="list-item">

                    <div>

                        <h3>
                            ${escapeHtml(payment.title)}
                        </h3>

                        <p>
                            ${formatDate(payment.date)}
                        </p>

                    </div>

                    <strong>
                        ₱${Number(payment.amount).toLocaleString()}
                    </strong>

                </div>
            `;

        }).join("");

}


/* =========================
   TASK ACTIONS
========================= */

function setTaskFilter(filter) {

    currentTaskFilter =
        filter;


    document.querySelectorAll(
        ".filter-button"
    ).forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === filter
        );

    });


    renderTasks();

}


function renderTasks() {

    const container =
        document.getElementById(
            "taskList"
        );


    if (!container || !dashboardData) {
        return;
    }


    let tasks =
        dashboardData.tasks;


    if (currentTaskFilter === "pending") {

        tasks =
            tasks.filter(
                task => !task.completed
            );

    }


    if (currentTaskFilter === "completed") {

        tasks =
            tasks.filter(
                task => task.completed
            );

    }


    if (!tasks.length) {

        container.innerHTML =
            `<div class="dashboard-card">
                <div class="empty-state">
                    No tasks found.
                </div>
            </div>`;

        return;
    }


    container.innerHTML =
        tasks.map(task => {

            return `
                <div class="list-item">

                    <div class="list-item-left">

                        <input
                            type="checkbox"
                            ${task.completed ? "checked" : ""}
                            onchange="toggleTask(${task.id})">

                        <div>

                            <h3>
                                ${escapeHtml(task.title)}
                            </h3>

                            <p>
                                ${formatDate(task.date)}
                                ·
                                ${escapeHtml(task.priority)}
                            </p>

                        </div>

                    </div>

                    <button
                        class="delete-button"
                        onclick="deleteTask(${task.id})">
                        Delete
                    </button>

                </div>
            `;

        }).join("");

}


function toggleTask(id) {

    const task =
        dashboardData.tasks.find(
            item => item.id === id
        );


    if (!task) return;


    task.completed =
        !task.completed;


    saveDashboardData();

    renderAll();

}


function deleteTask(id) {

    dashboardData.tasks =
        dashboardData.tasks.filter(
            item => item.id !== id
        );


    saveDashboardData();

    renderAll();

}


function openTaskModal() {

    document
        .getElementById("taskModal")
        ?.classList.remove("hidden");

}


document.getElementById("taskForm")?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        dashboardData.tasks.push({

            id: Date.now(),

            title:
                document
                    .getElementById("taskTitle")
                    .value
                    .trim(),

            date:
                document
                    .getElementById("taskDate")
                    .value,

            priority:
                document
                    .getElementById("taskPriority")
                    .value,

            completed: false

        });


        saveDashboardData();

        this.reset();

        closeModal("taskModal");

        renderAll();

    }
);


/* =========================
   SCHOOL ACTIONS
========================= */

function openSchoolModal() {

    document
        .getElementById("schoolModal")
        ?.classList.remove("hidden");

}


function deleteSchool(id) {

    dashboardData.school =
        dashboardData.school.filter(
            item => item.id !== id
        );


    saveDashboardData();

    renderAll();

}


function renderSchool() {

    const container =
        document.getElementById(
            "schoolList"
        );


    if (!container || !dashboardData) {
        return;
    }


    if (!dashboardData.school.length) {

        container.innerHTML =
            `<div class="dashboard-card">
                <div class="empty-state">
                    No school activities yet.
                </div>
            </div>`;

        return;
    }


    container.innerHTML =
        dashboardData.school.map(item => {

            return `
                <div class="list-item">

                    <div>

                        <h3>
                            ${escapeHtml(item.title)}
                        </h3>

                        <p>
                            ${escapeHtml(item.subject || "School")}
                            ·
                            ${formatDate(item.date)}
                            ${item.time ? " · " + item.time : ""}
                        </p>

                    </div>

                    <button
                        class="delete-button"
                        onclick="deleteSchool(${item.id})">
                        Delete
                    </button>

                </div>
            `;

        }).join("");

}


document.getElementById("schoolForm")?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        dashboardData.school.push({

            id: Date.now(),

            title:
                document
                    .getElementById("schoolTitle")
                    .value
                    .trim(),

            subject:
                document
                    .getElementById("schoolSubject")
                    .value
                    .trim(),

            date:
                document
                    .getElementById("schoolDate")
                    .value,

            time:
                document
                    .getElementById("schoolTime")
                    .value

        });


        saveDashboardData();

        this.reset();

        closeModal("schoolModal");

        renderAll();

    }
);


/* =========================
   PAYMENT ACTIONS
========================= */

function openPaymentModal() {

    document
        .getElementById("paymentModal")
        ?.classList.remove("hidden");

}


function togglePayment(id) {

    const payment =
        dashboardData.payments.find(
            item => item.id === id
        );


    if (!payment) return;


    payment.paid =
        !payment.paid;


    saveDashboardData();

    renderAll();

}


function deletePayment(id) {

    dashboardData.payments =
        dashboardData.payments.filter(
            item => item.id !== id
        );


    saveDashboardData();

    renderAll();

}


function renderPayments() {

    const container =
        document.getElementById(
            "paymentList"
        );


    if (!container || !dashboardData) {
        return;
    }


    if (!dashboardData.payments.length) {

        container.innerHTML =
            `<div class="dashboard-card">
                <div class="empty-state">
                    No payments added yet.
                </div>
            </div>`;

        updatePaymentSummary();

        return;
    }


    container.innerHTML =
        dashboardData.payments.map(payment => {

            return `
                <div class="list-item">

                    <div class="list-item-left">

                        <input
                            type="checkbox"
                            ${payment.paid ? "checked" : ""}
                            onchange="togglePayment(${payment.id})">

                        <div>

                            <h3>
                                ${escapeHtml(payment.title)}
                            </h3>

                            <p>
                                Due ${formatDate(payment.date)}
                            </p>

                        </div>

                    </div>


                    <div style="display:flex;align-items:center;gap:10px;">

                        <strong>
                            ₱${Number(payment.amount).toLocaleString()}
                        </strong>

                        <button
                            class="delete-button"
                            onclick="deletePayment(${payment.id})">
                            Delete
                        </button>

                    </div>

                </div>
            `;

        }).join("");


    updatePaymentSummary();

}


function updatePaymentSummary() {

    if (!dashboardData) return;


    const total =
        dashboardData.payments.reduce(
            (sum,payment) =>
                sum + Number(payment.amount || 0),
            0
        );


    const paid =
        dashboardData.payments
            .filter(payment => payment.paid)
            .reduce(
                (sum,payment) =>
                    sum + Number(payment.amount || 0),
                0
            );


    const remaining =
        total - paid;


    const totalElement =
        document.getElementById(
            "paymentTotal"
        );


    const paidElement =
        document.getElementById(
            "paymentPaid"
        );


    const remainingElement =
        document.getElementById(
            "paymentRemaining"
        );


    if (totalElement) {
        totalElement.textContent =
            "₱" + total.toLocaleString();
    }


    if (paidElement) {
        paidElement.textContent =
            "₱" + paid.toLocaleString();
    }


    if (remainingElement) {
        remainingElement.textContent =
            "₱" + remaining.toLocaleString();
    }

}


document.getElementById("paymentForm")?.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        dashboardData.payments.push({

            id: Date.now(),

            title:
                document
                    .getElementById("paymentTitle")
                    .value
                    .trim(),

            amount:
                Number(
                    document
                        .getElementById("paymentAmount")
                        .value
                ),

            date:
                document
                    .getElementById("paymentDate")
                    .value,

            paid: false

        });


        saveDashboardData();

        this.reset();

        closeModal("paymentModal");

        renderAll();

    }
);


/* =========================
   SAVINGS
========================= */

function addSavings() {

    const amount =
        prompt(
            "How much would you like to add to your savings?"
        );


    if (amount === null) return;


    const number =
        Number(amount);


    if (
        !Number.isFinite(number) ||
        number <= 0
    ) {

        alert(
            "Please enter a valid amount."
        );

        return;
    }


    dashboardData.savings +=
        number;


    saveDashboardData();

    updateSavingsDisplay();

}


function removeSavings() {

    const amount =
        prompt(
            "How much would you like to remove from your savings?"
        );


    if (amount === null) return;


    const number =
        Number(amount);


    if (
        !Number.isFinite(number) ||
        number <= 0
    ) {

        alert(
            "Please enter a valid amount."
        );

        return;
    }


    dashboardData.savings =
        Math.max(
            0,
            dashboardData.savings - number
        );


    saveDashboardData();

    updateSavingsDisplay();

}


function setSavingsGoal() {

    const amount =
        prompt(
            "What is your savings goal?"
        );


    if (amount === null) return;


    const number =
        Number(amount);


    if (
        !Number.isFinite(number) ||
        number <= 0
    ) {

        alert(
            "Please enter a valid savings goal."
        );

        return;
    }


    dashboardData.savingsGoal =
        number;


    saveDashboardData();

    updateSavingsDisplay();

}


function updateSavingsDisplay() {

    if (!dashboardData) return;


    const savings =
        Number(dashboardData.savings || 0);

    const goal =
        Number(dashboardData.savingsGoal || 0);


    let percent =
        goal > 0
            ? (savings / goal) * 100
            : 0;


    percent =
        Math.min(100, Math.max(0, percent));


    const remaining =
        Math.max(0, goal - savings);


    const current =
        document.getElementById(
            "savingsCurrent"
        );


    const goalElement =
        document.getElementById(
            "savingsGoal"
        );


    const progress =
        document.getElementById(
            "savingsProgress"
        );


    const percentElement =
        document.getElementById(
            "savingsPercent"
        );


    const remainingElement =
        document.getElementById(
            "savingsRemaining"
        );


    if (current) {
        current.textContent =
            "₱" + savings.toLocaleString();
    }


    if (goalElement) {
        goalElement.textContent =
            "₱" + goal.toLocaleString();
    }


    if (progress) {
        progress.style.width =
            percent + "%";
    }


    if (percentElement) {
        percentElement.textContent =
            Math.round(percent) +
            "% complete";
    }


    if (remainingElement) {
        remainingElement.textContent =
            "₱" +
            remaining.toLocaleString() +
            " remaining";
    }


    /* BIG SAVINGS */

    const bigCurrent =
        document.getElementById(
            "bigSavingsCurrent"
        );


    const bigGoal =
        document.getElementById(
            "bigSavingsGoal"
        );


    const bigProgress =
        document.getElementById(
            "bigSavingsProgress"
        );


    const bigPercent =
        document.getElementById(
            "bigSavingsPercent"
        );


    if (bigCurrent) {
        bigCurrent.textContent =
            "₱" + savings.toLocaleString();
    }


    if (bigGoal) {
        bigGoal.textContent =
            "₱" + goal.toLocaleString();
    }


    if (bigProgress) {
        bigProgress.style.width =
            percent + "%";
    }


    if (bigPercent) {
        bigPercent.textContent =
            Math.round(percent) + "%";
    }

}


/* =========================
   PROFILE
========================= */

function saveProfile() {

    const nameInput =
        document.getElementById(
            "profileName"
        );


    const fileInput =
        document.getElementById(
            "profilePicture"
        );


    const message =
        document.getElementById(
            "profileMessage"
        );


    if (!nameInput || !message) {
        return;
    }


    const name =
        nameInput.value.trim();


    if (!name) {

        message.textContent =
            "Please enter a name.";

        message.style.color =
            "red";

        return;
    }


    if (name.length > 24) {

        message.textContent =
            "Name must be 24 characters or less.";

        message.style.color =
            "red";

        return;
    }


    dashboardData.profileName =
        name;


    loggedInUser.name =
        name;


    localStorage.setItem(
        "loggedInUser",
        JSON.stringify(loggedInUser)
    );


    /* UPDATE USERS LIST */

    const userIndex =
        users.findIndex(
            user =>
                user.email === loggedInUser.email
        );


    if (userIndex !== -1) {

        users[userIndex].name =
            name;


        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

    }


    if (
        fileInput &&
        fileInput.files &&
        fileInput.files[0]
    ) {

        const reader =
            new FileReader();


        reader.onload =
            function(event) {

                dashboardData.profilePicture =
                    event.target.result;


                saveDashboardData();

                updateUserHeader();


                message.textContent =
                    "Profile saved successfully!";

                message.style.color =
                    "#35a56a";

            };


        reader.readAsDataURL(
            fileInput.files[0]
        );

    } else {

        saveDashboardData();

        updateUserHeader();


        message.textContent =
            "Profile saved successfully!";

        message.style.color =
            "#35a56a";

    }

}


/* =========================
   DARK MODE
========================= */

function updateDarkModeDisplay() {

    const isDark =
        document.body.classList.contains(
            "dark-mode"
        );


    const toggle =
        document.getElementById(
            "darkModeToggle"
        );


    const status =
        document.getElementById(
            "themeStatus"
        );


    const icon =
        document.getElementById(
            "themeIcon"
        );


    if (toggle) {
        toggle.checked =
            isDark;
    }


    if (status) {

        status.textContent =
            isDark
                ? "Dark mode"
                : "Light mode";

    }


    if (icon) {

        icon.textContent =
            isDark
                ? "🌙"
                : "☀️";

    }

}


function updateDarkModeButton() {

    updateDarkModeDisplay();

}


function toggleDarkMode() {

    const isDark =
        !document.body.classList.contains(
            "dark-mode"
        );


    document.body.classList.toggle(
        "dark-mode",
        isDark
    );


    localStorage.setItem(
        "taskflowDarkMode",
        isDark ? "true" : "false"
    );


    updateDarkModeDisplay();

}


function setDarkModeFromSwitch(toggle) {

    if (!toggle) return;


    const isDark =
        Boolean(toggle.checked);


    document.body.classList.toggle(
        "dark-mode",
        isDark
    );


    localStorage.setItem(
        "taskflowDarkMode",
        isDark ? "true" : "false"
    );


    updateDarkModeDisplay();

}


function loadDarkMode() {

    if (
        localStorage.getItem(
            "taskflowDarkMode"
        ) === "true"
    ) {

        document.body.classList.add(
            "dark-mode"
        );

    } else {

        document.body.classList.remove(
            "dark-mode"
        );

    }


    updateDarkModeDisplay();

}


/* =========================
   MODALS
========================= */

function closeModal(id) {

    document
        .getElementById(id)
        ?.classList.add("hidden");

}


document.querySelectorAll(
    ".modal"
).forEach(modal => {

    modal.addEventListener(
        "click",
        event => {

            if (
                event.target === modal
            ) {

                modal.classList.add(
                    "hidden"
                );

            }

        }
    );

});


/* =========================
   LOGOUT
========================= */

function logout() {

    localStorage.removeItem(
        "loggedInUser"
    );


    window.location.href =
        "index.html";

}


/* =========================
   ESCAPE HTML
========================= */

function escapeHtml(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================
   RENDER EVERYTHING
========================= */

function renderAll() {

    updateUserHeader();

    updateSummary();

    renderTodayTasks();

    renderUpcoming();

    renderPaymentOverview();

    renderTasks();

    renderSchool();

    renderPayments();

    updateSavingsDisplay();

}


/* =========================
   START DASHBOARD
========================= */

if (
    document.body.classList.contains(
        "dashboard-page"
    )
) {

    loggedInUser =
        JSON.parse(
            localStorage.getItem(
                "loggedInUser"
            )
        );


    if (!loggedInUser) {

        window.location.href =
            "index.html";

    } else {

        loadDashboardData();

        loadDarkMode();

        renderAll();

    }

}
