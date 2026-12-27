/* =========================================================
   TRIPLY HAITI - MAIN APPLICATION
   ========================================================= */

const DB = {
    activities: "triply_activities",
    registrations: "triply_registrations",
    feedback: "triply_feedback",
    settings: "triply_settings",
    language: "triply_language"
};

let currentLanguage = localStorage.getItem(DB.language) || "fr";
let currentCategory = "all";

/* =========================================================
   DATA HELPERS
   ========================================================= */

function readData(key, fallback = []) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        console.error("Storage error:", error);
        return fallback;
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

/* =========================================================
   TRANSLATIONS
   ========================================================= */

const translations = {
    fr: {
        navHome: "Accueil",
        navActivities: "Activités",
        navAbout: "À propos",
        navFeedback: "Avis",
        heroTitle: "One trip a thousand memories",
        heroText: "Des activités, des rencontres et des expériences à partager.",
        discover: "Découvrir les activités",
        explore: "EXPLOREZ",
        activitiesTitle: "Nos activités",
        activitiesText: "Choisissez une activité et créez de nouveaux souvenirs.",
        all: "Tout",
        aboutTitle: "Plus qu'une activité, une expérience.",
        aboutText: "TRIPLY HAITI est une plateforme qui rassemble les personnes autour d'activités, de rencontres et de moments inoubliables.",
        community: "COMMUNAUTÉ",
        feedbackTitle: "Partagez votre expérience",
        feedbackText: "Votre avis nous aide à améliorer nos activités.",
        yourName: "Votre nom",
        yourMessage: "Votre commentaire",
        send: "Envoyer",
        register: "S'inscrire",
        noActivities: "Aucune activité disponible pour le moment.",
        date: "Date",
        time: "Heure",
        location: "Lieu",
        price: "Prix",
        capacity: "Places disponibles",
        registerTitle: "Inscription à l'activité",
        fullName: "Nom complet",
        phone: "Numéro de téléphone",
        birthDate: "Date de naissance",
        paymentMethod: "Mode de paiement",
        paymentReference: "Référence de paiement",
        ageConfirmation: "Je confirme avoir au moins 18 ans et que mes informations sont exactes.",
        confirmRegistration: "Confirmer l'inscription",
        selectPayment: "Choisir un mode de paiement",
        paymentInstructions: "Effectuez votre paiement avec les informations ci-dessous.",
        cashInstructions: "Le paiement sera effectué en personne.",
        paymentNumber: "Numéro",
        registrationSuccess: "Votre inscription a été enregistrée. Elle est en attente de confirmation.",
        registrationError: "Une erreur est survenue. Vérifiez les informations saisies.",
        ageError: "Vous devez avoir au moins 18 ans pour participer.",
        alreadyRegistered: "Ce numéro est déjà inscrit à cette activité.",
        fullActivity: "Cette activité est complète.",
        hiddenActivity: "Cette activité n'est pas disponible.",
        requiredFields: "Veuillez remplir tous les champs obligatoires.",
        feedbackSuccess: "Merci ! Votre avis a été envoyé.",
        feedbackError: "Veuillez remplir tous les champs.",
        noFeedback: "Aucun avis pour le moment."
    },

    ht: {
        navHome: "Akèy",
        navActivities: "Aktivite",
        navAbout: "Konsènan nou",
        navFeedback: "Opinyon",
        heroTitle: "One trip a thousand memories",
        heroText: "Aktivite, rankont ak bèl eksperyans pou nou pataje.",
        discover: "Dekouvri aktivite yo",
        explore: "DEKOUVRI",
        activitiesTitle: "Aktivite nou yo",
        activitiesText: "Chwazi yon aktivite epi kreye nouvo souvni.",
        all: "Tout",
        aboutTitle: "Plis pase yon aktivite, se yon eksperyans.",
        aboutText: "TRIPLY HAITI se yon platfòm ki mete moun ansanm atravè aktivite, rankont ak moman espesyal.",
        community: "KOMINOTE",
        feedbackTitle: "Pataje eksperyans ou",
        feedbackText: "Opinyon ou ede nou amelyore aktivite nou yo.",
        yourName: "Non ou",
        yourMessage: "Kòmantè ou",
        send: "Voye",
        register: "Enskri",
        noActivities: "Pa gen aktivite ki disponib pou kounye a.",
        date: "Dat",
        time: "Lè",
        location: "Kote",
        price: "Pri",
        capacity: "Plas ki disponib",
        registerTitle: "Enskripsyon pou aktivite a",
        fullName: "Non konplè",
        phone: "Nimewo telefòn",
        birthDate: "Dat nesans",
        paymentMethod: "Metòd peman",
        paymentReference: "Referans peman",
        ageConfirmation: "Mwen konfime mwen gen omwen 18 an epi enfòmasyon mwen yo kòrèk.",
        confirmRegistration: "Konfime enskripsyon an",
        selectPayment: "Chwazi yon metòd peman",
        paymentInstructions: "Fè peman ou avèk enfòmasyon ki anba yo.",
        cashInstructions: "Ou ap fè peman an an pèsòn.",
        paymentNumber: "Nimewo",
        registrationSuccess: "Enskripsyon ou anrejistre. Li ap tann konfimasyon.",
        registrationError: "Gen yon erè ki fèt. Verifye enfòmasyon ou antre yo.",
        ageError: "Ou dwe gen omwen 18 an pou patisipe.",
        alreadyRegistered: "Nimewo sa a deja enskri pou aktivite sa a.",
        fullActivity: "Aktivite sa a deja konplè.",
        hiddenActivity: "Aktivite sa a pa disponib.",
        requiredFields: "Tanpri ranpli tout chan ki obligatwa yo.",
        feedbackSuccess: "Mèsi! Nou resevwa opinyon ou.",
        feedbackError: "Tanpri ranpli tout chan yo.",
        noFeedback: "Pa gen opinyon pou kounye a."
    }
};

function t(key) {
    return translations[currentLanguage]?.[key] || translations.fr[key] || key;
}

function applyLanguage() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });

    const selector = document.getElementById("languageSelector");

    if (selector) selector.value = currentLanguage;

    renderActivities();
    renderFeedback();
}

function changeLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;
    localStorage.setItem(DB.language, language);
    applyLanguage();
}

/* =========================================================
   DEFAULT ACTIVITIES
   ========================================================= */

function seedActivities() {
    const existing = readData(DB.activities, null);

    if (Array.isArray(existing) && existing.length > 0) return;

    const defaults = [
        {
            id: "activity-1",
            title: "Game Night",
            category: "Game & Chill",
            description: "Une soirée conviviale autour des jeux de société, du plaisir et des rencontres.",
            date: "2027-01-15",
            time: "17:00",
            location: "À confirmer",
            price: 1500,
            capacity: 30,
            image: "images/game-night.jpeg",
            status: "Published"
        },
        {
            id: "activity-2",
            title: "Music & Drinks",
            category: "Music & Drinks",
            description: "Musique, ambiance et moments inoubliables entre amis.",
            date: "2027-01-25",
            time: "18:00",
            location: "À confirmer",
            price: 2500,
            capacity: 40,
            image: "images/music.jpeg",
            status: "Published"
        },
        {
            id: "activity-3",
            title: "Food & Social",
            category: "Food & Social",
            description: "Une expérience culinaire et sociale pour découvrir, partager et profiter.",
            date: "2027-02-05",
            time: "16:00",
            location: "À confirmer",
            price: 2000,
            capacity: 25,
            image: "images/food.jpeg",
            status: "Published"
        }
    ];

    saveData(DB.activities, defaults);
}

function getActivities() {
    const activities = readData(DB.activities, []);

    if (!Array.isArray(activities)) return [];

    return activities.filter(activity => activity.status === "Published");
}

/* =========================================================
   ACTIVITY FILTERS AND DISPLAY
   ========================================================= */

function formatDate(date) {
    if (!date) return "";

    const value = new Date(date + "T00:00:00");

    if (isNaN(value.getTime())) return date;

    return value.toLocaleDateString(
        currentLanguage === "ht" ? "fr-FR" : "fr-FR",
        { day: "numeric", month: "long", year: "numeric" }
    );
}

function renderActivities() {
    const grid = document.getElementById("activityGrid");
    if (!grid) return;

    let activities = getActivities();

    if (currentCategory !== "all") {
        activities = activities.filter(activity =>
            activity.category === currentCategory
        );
    }

    if (activities.length === 0) {
        grid.innerHTML = `<p class="empty-message">${t("noActivities")}</p>`;
        return;
    }

    grid.innerHTML = activities.map(activity => `
        <article class="activity-card">
            <div class="activity-image">
                <img
                    src="${escapeHTML(activity.image || "images/hero.jpeg")}"
                    alt="${escapeHTML(activity.title)}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='images/hero.jpeg';"
                >
            </div>

            <div class="activity-info">
                <small>${escapeHTML(activity.category)}</small>

                <h3>${escapeHTML(activity.title)}</h3>

                <p>${escapeHTML(activity.description)}</p>

                <div class="activity-details">
                    <p><strong>${t("date")}:</strong> ${escapeHTML(formatDate(activity.date))}</p>
                    <p><strong>${t("time")}:</strong> ${escapeHTML(activity.time)}</p>
                    <p><strong>${t("location")}:</strong> ${escapeHTML(activity.location)}</p>
                    <p><strong>${t("price")}:</strong> ${Number(activity.price || 0).toLocaleString("fr-FR")} HTG</p>
                    <p><strong>${t("capacity")}:</strong> ${escapeHTML(activity.capacity)}</p>
                </div>

                <button
                    type="button"
                    class="main-button register-btn"
                    data-register="${escapeHTML(activity.id)}"
                >
                    ${t("register")}
                </button>
            </div>
        </article>
    `).join("");
}

function handleCategoryFilter(event) {
    const button = event.target.closest(".filter");
    if (!button) return;

    currentCategory = button.dataset.category;

    document.querySelectorAll(".filter").forEach(item => {
        item.classList.toggle("active", item === button);
    });

    renderActivities();
}

/* =========================================================
   REGISTRATION MODAL
   ========================================================= */

function openRegistration(activityId) {
    const activity = readData(DB.activities, []).find(item =>
        item.id === activityId
    );

    if (!activity || activity.status !== "Published") {
        alert(t("hiddenActivity"));
        return;
    }

    const modal = document.getElementById("registrationModal");

    document.getElementById("activityId").value = activityId;
    document.getElementById("selectedActivity").textContent = activity.title;
    document.getElementById("registrationMessage").textContent = "";

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");

    displayPaymentInstructions(
        document.getElementById("paymentMethod").value
    );
}

function closeRegistration() {
    const modal = document.getElementById("registrationModal");

    if (!modal) return;

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
}

function calculateAge(dateString) {
    if (!dateString) return 0;

    const birth = new Date(dateString + "T00:00:00");
    const today = new Date();

    if (isNaN(birth.getTime()) || birth > today) return 0;

    let age = today.getFullYear() - birth.getFullYear();

    if (
        today.getMonth() < birth.getMonth() ||
        (
            today.getMonth() === birth.getMonth() &&
            today.getDate() < birth.getDate()
        )
    ) {
        age--;
    }

    return age;
}

/* =========================================================
   PAYMENT INSTRUCTIONS
   ========================================================= */

function displayPaymentInstructions(method) {
    const container = document.getElementById("paymentInstructions");
    if (!container) return;

    const settings = readData(DB.settings, {});

    if (method === "MonCash") {
        container.innerHTML = `
            <strong>MonCash</strong>
            <p>${t("paymentNumber")}: ${escapeHTML(settings.moncashNumber || "À confirmer")}</p>
            <p>${t("paymentInstructions")}</p>
        `;
    } else if (method === "NatCash") {
        container.innerHTML = `
            <strong>NatCash</strong>
            <p>${t("paymentNumber")}: ${escapeHTML(settings.natcashNumber || "À confirmer")}</p>
            <p>${t("paymentInstructions")}</p>
        `;
    } else if (method === "Cash") {
        container.innerHTML = `
            <strong>Cash</strong>
            <p>${t("cashInstructions")}</p>
        `;
    } else {
        container.innerHTML = "";
    }
}

/* =========================================================
   REGISTRATION SUBMISSION
   ========================================================= */

function handleRegistration(event) {
    event.preventDefault();

    const activityId = document.getElementById("activityId").value;
    const name = document.getElementById("participantName").value.trim();
    const phone = document.getElementById("participantPhone").value.trim();
    const email = document.getElementById("participantEmail").value.trim();
    const birthDate = document.getElementById("birthDate").value;
    const paymentMethod = document.getElementById("paymentMethod").value;
    const paymentReference = document.getElementById("paymentReference").value.trim();
    const ageConfirmation = document.getElementById("ageConfirmation").checked;

    const message = document.getElementById("registrationMessage");

    function showMessage(text, success = false) {
        message.textContent = text;
        message.style.color = success ? "green" : "#b52d2d";
    }

    if (!activityId || !name || !phone || !birthDate || !paymentMethod) {
        showMessage(t("requiredFields"));
        return;
    }

    const age = calculateAge(birthDate);

    if (age < 18 ) {
        alert("You must be at least 18 years old to register.");
        return;
    }

    const activities = readData(DB.activities, []);
    const activity = activities.find(item => item.id === activityId);

    if (!activity || activity.status !== "Published") {
        showMessage(t("hiddenActivity"));
        return;
    }

    const registrations = readData(DB.registrations, []);

    const duplicate = registrations.some(item =>
        item.activityId === activityId &&
        item.phone === phone &&
        item.status !== "Rejected"
    );

    if (duplicate) {
        showMessage(t("alreadyRegistered"));
        return;
    }

    const activeRegistrations = registrations.filter(item =>
        item.activityId === activityId &&
        item.status !== "Rejected"
    );

    if (activeRegistrations.length >= Number(activity.capacity)) {
        showMessage(t("fullActivity"));
        return;
    }

    registrations.push({
        id: "registration-" + Date.now(),
        activityId,
        activityTitle: activity.title,
        name,
        phone,
        email,
        birthDate,
        age,
        paymentMethod,
        paymentReference,
        status: "Pending",
        createdAt: new Date().toISOString()
    });

    saveData(DB.registrations, registrations);

    showMessage(t("registrationSuccess"), true);

    document.getElementById("registrationForm").reset();
    document.getElementById("paymentInstructions").innerHTML = "";

    setTimeout(closeRegistration, 2500);
}

/* =========================================================
   FEEDBACK
   ========================================================= */

function handleFeedback(event) {
    event.preventDefault();

    const name = document.getElementById("feedbackName").value.trim();
    const message = document.getElementById("feedbackMessage").value.trim();
    const status = document.getElementById("feedbackStatus");

    if (!name || !message) {
        status.textContent = t("feedbackError");
        return;
    }

    const feedback = readData(DB.feedback, []);

    feedback.push({
        id: "feedback-" + Date.now(),
        name,
        message,
        status: "Published",
        createdAt: new Date().toISOString()
    });

    saveData(DB.feedback, feedback);

    status.textContent = t("feedbackSuccess");
    status.style.color = "green";

    document.getElementById("feedbackForm").reset();

    renderFeedback();
}

function renderFeedback() {
    const container = document.getElementById("feedbackList");
    if (!container) return;

    const feedback = readData(DB.feedback, []).filter(item =>
        item.status === "Published"
    );

    if (!feedback.length) {
        container.innerHTML = `<p>${t("noFeedback")}</p>`;
        return;
    }

    container.innerHTML = feedback.map(item => `
        <article class="feedback-item">
            <h4>${escapeHTML(item.name)}</h4>
            <p>${escapeHTML(item.message)}</p>
        </article>
    `).join("");
}

/* =========================================================
   INITIALIZATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    seedActivities();

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

    applyLanguage();

    document.getElementById("languageSelector")
        ?.addEventListener("change", event => {
            changeLanguage(event.target.value);
        });

    document.querySelector(".filters")
        ?.addEventListener("click", handleCategoryFilter);

    document.addEventListener("click", event => {
        const registerButton = event.target.closest("[data-register]");

        if (registerButton) {
            openRegistration(registerButton.dataset.register);
        }
    });

    document.getElementById("closeModal")
        ?.addEventListener("click", closeRegistration);

    document.getElementById("registrationForm")
        ?.addEventListener("submit", handleRegistration);

    document.getElementById("feedbackForm")
        ?.addEventListener("submit", handleFeedback);

    document.getElementById("paymentMethod")
        ?.addEventListener("change", event => {
            displayPaymentInstructions(event.target.value);
        });

    document.getElementById("registrationModal")
        ?.addEventListener("click", event => {
            if (event.target.id === "registrationModal") {
                closeRegistration();
            }
        });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeRegistration();
    });
});

window.openRegistration = openRegistration;
window.closeRegistration = closeRegistration;
window.changeLanguage = changeLanguage;
window.renderActivities = renderActivities;
window.renderFeedback = renderFeedback;