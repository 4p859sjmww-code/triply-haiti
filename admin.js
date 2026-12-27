/* =========================================================
   TRIPLY HAITI - ADMIN DASHBOARD
   ========================================================= */

const DB = {
    activities: "triply_activities",
    registrations: "triply_registrations",
    feedback: "triply_feedback",
    settings: "triply_settings",
    language: "triply_language"
};

/*
   Prototype password only.
   Replace with secure server-side authentication before launch.
*/
const ADMIN_PASSWORD = "TriplyAdmin2027!";

let adminLanguage = localStorage.getItem(DB.language) || "fr";

/* =========================================================
   TRANSLATIONS
   ========================================================= */

const adminTranslations = {
    fr: {
        adminAccess: "Espace administrateur",
        loginDescription: "Connectez-vous pour gérer votre plateforme.",
        password: "Mot de passe",
        login: "Se connecter",
        backToWebsite: "Retour au site",
        workspace: "ESPACE DE TRAVAIL",
        overview: "Tableau de bord",
        activities: "Activités",
        registrations: "Inscriptions",
        feedback: "Avis",
        settings: "Paramètres",
        logout: "Déconnexion",
        adminTitle: "Administration",
        overviewDescription: "Vue générale de votre plateforme.",
        totalActivities: "Total des activités",
        totalRegistrations: "Inscriptions",
        pendingRegistrations: "En attente",
        totalFeedback: "Avis",
        manageActivities: "Gestion des activités",
        activitiesDescription: "Créez et gérez les activités disponibles.",
        addActivity: "Ajouter une activité",
        activityFormTitle: "Informations de l'activité",
        activityName: "Nom de l'activité",
        category: "Catégorie",
        description: "Description",
        date: "Date",
        time: "Heure",
        location: "Lieu",
        price: "Prix (HTG)",
        capacity: "Capacité",
        image: "Image",
        imageHelp: "Exemple : images/game-night.jpeg",
        visibility: "Visibilité",
        save: "Enregistrer",
        cancel: "Annuler",
        manageRegistrations: "Gestion des inscriptions",
        registrationsDescription: "Consultez et gérez les participants.",
        manageFeedback: "Gestion des avis",
        feedbackDescription: "Gérez les avis publiés sur votre plateforme.",
        paymentSettings: "Paramètres de paiement",
        settingsDescription: "Configurez les informations de paiement.",
        saveSettings: "Enregistrer les paramètres",
        edit: "Modifier",
        delete: "Supprimer",
        publish: "Publier",
        hide: "Masquer",
        confirm: "Confirmer",
        reject: "Rejeter",
        pending: "En attente",
        confirmed: "Confirmée",
        rejected: "Rejetée",
        published: "Publié",
        hidden: "Masqué",
        noData: "Aucune donnée disponible.",
        saved: "Modifications enregistrées.",
        deleted: "Élément supprimé.",
        wrongPassword: "Mot de passe incorrect.",
        confirmDelete: "Voulez-vous vraiment supprimer cet élément ?",
        participant: "Participant",
        payment: "Paiement",
        paymentReference: "Référence",
        status: "Statut",
        noImage: "Aucune image",
        registrationDate: "Date d'inscription"
    },

    ht: {
        adminAccess: "Espas administrasyon",
        loginDescription: "Konekte pou jere platfòm ou a.",
        password: "Modpas",
        login: "Konekte",
        backToWebsite: "Retounen sou sit la",
        workspace: "ESPAS TRAVAY",
        overview: "Tablo kontwòl",
        activities: "Aktivite",
        registrations: "Enskripsyon",
        feedback: "Opinyon",
        settings: "Paramèt",
        logout: "Dekonekte",
        adminTitle: "Administrasyon",
        overviewDescription: "Yon apèsi sou platfòm ou a.",
        totalActivities: "Total aktivite yo",
        totalRegistrations: "Enskripsyon yo",
        pendingRegistrations: "An atant",
        totalFeedback: "Opinyon",
        manageActivities: "Jesyon aktivite yo",
        activitiesDescription: "Kreye epi jere aktivite ki disponib yo.",
        addActivity: "Ajoute yon aktivite",
        activityFormTitle: "Enfòmasyon sou aktivite a",
        activityName: "Non aktivite a",
        category: "Kategori",
        description: "Deskripsyon",
        date: "Dat",
        time: "Lè",
        location: "Kote",
        price: "Pri (HTG)",
        capacity: "Kantite plas",
        image: "Imaj",
        imageHelp: "Egzanp: images/game-night.jpeg",
        visibility: "Vizibilite",
        save: "Anrejistre",
        cancel: "Anile",
        manageRegistrations: "Jesyon enskripsyon yo",
        registrationsDescription: "Konsilte epi jere patisipan yo.",
        manageFeedback: "Jesyon opinyon yo",
        feedbackDescription: "Jere opinyon ki pibliye sou platfòm ou a.",
        paymentSettings: "Paramèt peman",
        settingsDescription: "Konfigire enfòmasyon peman yo.",
        saveSettings: "Anrejistre paramèt yo",
        edit: "Modifye",
        delete: "Efase",
        publish: "Pibliye",
        hide: "Kache",
        confirm: "Konfime",
        reject: "Refize",
        pending: "An atant",
        confirmed: "Konfime",
        rejected: "Refize",
        published: "Pibliye",
        hidden: "Kache",
        noData: "Pa gen done ki disponib.",
        saved: "Modifikasyon yo anrejistre.",
        deleted: "Eleman an efase.",
        wrongPassword: "Modpas la pa kòrèk.",
        confirmDelete: "Èske ou sèten ou vle efase eleman sa a?",
        participant: "Patisipan",
        payment: "Peman",
        paymentReference: "Referans",
        status: "Estati",
        noImage: "Pa gen imaj",
        registrationDate: "Dat enskripsyon"
    }
};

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

function t(key) {
    return adminTranslations[adminLanguage]?.[key] ||
        adminTranslations.fr[key] || key;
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
   LANGUAGE
   ========================================================= */

function applyAdminLanguage() {
    document.documentElement.lang = adminLanguage;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });

    const selector = document.getElementById("adminLanguage");

    if (selector) selector.value = adminLanguage;

    renderDashboard();
}

function changeAdminLanguage(language) {
    if (!adminTranslations[language]) return;

    adminLanguage = language;
    localStorage.setItem(DB.language, language);

    applyAdminLanguage();
}

/* =========================================================
   LOGIN AND LOGOUT
   ========================================================= */

function showDashboard() {
    document.getElementById("loginSection").hidden = true;
    document.getElementById("dashboardSection").hidden = false;

    renderDashboard();
}

function handleLogin(event) {
    event.preventDefault();

    const password = document.getElementById("adminPassword").value;
    const message = document.getElementById("loginMessage");

    if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem("triply_admin_logged", "true");
        message.textContent = "";
        showDashboard();
    } else {
        message.textContent = t("wrongPassword");
    }
}

function logout() {
    sessionStorage.removeItem("triply_admin_logged");
    location.reload();
}

/* =========================================================
   NAVIGATION
   ========================================================= */

function openPage(page) {
    document.querySelectorAll(".admin-page").forEach(section => {
        section.classList.remove("active");
    });

    document.querySelectorAll(".side-link").forEach(button => {
        button.classList.remove("active");
    });

    const target = document.getElementById(page + "Page");
    const activeButton = document.querySelector(
        `.side-link[data-page="${page}"]`
    );

    if (!target || !activeButton) return;

    target.classList.add("active");
    activeButton.classList.add("active");

    renderDashboard();
}

/* =========================================================
   DASHBOARD
   ========================================================= */

function renderDashboard() {
    renderStatistics();
    renderAdminActivities();
    renderAdminRegistrations();
    renderAdminFeedback();
    loadSettings();
}

function renderStatistics() {
    const activities = readData(DB.activities, []);
    const registrations = readData(DB.registrations, []);
    const feedback = readData(DB.feedback, []);

    document.getElementById("totalActivities").textContent =
        activities.length;

    document.getElementById("totalRegistrations").textContent =
        registrations.length;

    document.getElementById("pendingRegistrations").textContent =
        registrations.filter(item => item.status === "Pending").length;

    document.getElementById("totalFeedback").textContent =
        feedback.length;
}

/* =========================================================
   ACTIVITY MANAGEMENT
   ========================================================= */

function renderAdminActivities() {
    const container = document.getElementById("adminActivitiesList");
    const activities = readData(DB.activities, []);

    if (!activities.length) {
        container.innerHTML = `<p class="empty-state">${t("noData")}</p>`;
        return;
    }

    container.innerHTML = activities.map(activity => `
        <article class="admin-item">
            <div>
                <h3>${escapeHTML(activity.title)}</h3>
                <p>${escapeHTML(activity.category)}</p>
                <p>${escapeHTML(activity.date)} · ${escapeHTML(activity.time)}</p>
                <p>${escapeHTML(activity.location)}</p>
                <p>${Number(activity.price || 0).toLocaleString("fr-FR")} HTG</p>
                <span class="status-label">${escapeHTML(activity.status)}</span>
            </div>

            <div class="admin-actions">
                <button class="primary-button"
                    data-action="edit-activity"
                    data-id="${escapeHTML(activity.id)}">
                    ${t("edit")}
                </button>

                <button class="danger-button"
                    data-action="delete-activity"
                    data-id="${escapeHTML(activity.id)}">
                    ${t("delete")}
                </button>
            </div>
        </article>
    `).join("");
}

function resetActivityForm() {
    const form = document.getElementById("activityForm");

    form.reset();

    document.getElementById("activityId").value = "";
    document.getElementById("imagePreviewContainer").hidden = true;

    form.hidden = true;
}

function showActivityForm() {
    resetActivityForm();

    const form = document.getElementById("activityForm");
    form.hidden = false;

    form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function editActivity(id) {
    const activity = readData(DB.activities, []).find(item =>
        item.id === id
    );

    if (!activity) return;

    document.getElementById("activityId").value = activity.id;
    document.getElementById("activityTitle").value = activity.title;
    document.getElementById("activityCategory").value = activity.category;
    document.getElementById("activityDescription").value = activity.description;
    document.getElementById("activityDate").value = activity.date;
    document.getElementById("activityTime").value = activity.time;
    document.getElementById("activityLocation").value = activity.location;
    document.getElementById("activityPrice").value = activity.price;
    document.getElementById("activityCapacity").value = activity.capacity;
    document.getElementById("activityImage").value = activity.image || "";
    document.getElementById("activityStatus").value = activity.status;

    updateImagePreview();

    document.getElementById("activityForm").hidden = false;

    document.getElementById("activityForm").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function handleActivitySave(event) {
    event.preventDefault();

    const activities = readData(DB.activities, []);
    const id = document.getElementById("activityId").value;

    const activity = {
        id: id || "activity-" + Date.now(),
        title: document.getElementById("activityTitle").value.trim(),
        category: document.getElementById("activityCategory").value,
        description: document.getElementById("activityDescription").value.trim(),
        date: document.getElementById("activityDate").value,
        time: document.getElementById("activityTime").value,
        location: document.getElementById("activityLocation").value.trim(),
        price: Number(document.getElementById("activityPrice").value),
        capacity: Number(document.getElementById("activityCapacity").value),
        image: document.getElementById("activityImage").value.trim(),
        status: document.getElementById("activityStatus").value
    };

    if (id) {
        const index = activities.findIndex(item => item.id === id);

        if (index !== -1) {
            activities[index] = activity;
        }
    } else {
        activities.push(activity);
    }

    saveData(DB.activities, activities);

    resetActivityForm();
    renderDashboard();

    alert(t("saved"));
}

function deleteActivity(id) {
    if (!confirm(t("confirmDelete"))) return;

    const activities = readData(DB.activities, []).filter(item =>
        item.id !== id
    );

    saveData(DB.activities, activities);
    renderDashboard();

    alert(t("deleted"));
}

/* =========================================================
   IMAGE PREVIEW
   ========================================================= */

function updateImagePreview() {
    const path = document.getElementById("activityImage").value.trim();
    const preview = document.getElementById("activityImagePreview");
    const container = document.getElementById("imagePreviewContainer");

    if (!path) {
        container.hidden = true;
        return;
    }

    preview.onerror = () => {
        container.hidden = true;
    };

    preview.onload = () => {
        container.hidden = false;
    };

    preview.src = path;
}

/* =========================================================
   REGISTRATION MANAGEMENT
   ========================================================= */

function renderAdminRegistrations() {
    const container = document.getElementById("adminRegistrationsList");
    const registrations = readData(DB.registrations, []);

    if (!registrations.length) {
        container.innerHTML = `<p class="empty-state">${t("noData")}</p>`;
        return;
    }

    container.innerHTML = registrations.map(item => `
        <article class="admin-item">
            <div>
                <h3>${escapeHTML(item.name)}</h3>
                <p><strong>${t("participant")}:</strong> ${escapeHTML(item.activityTitle)}</p>
                <p>${escapeHTML(item.phone)}</p>
                <p>${escapeHTML(item.email)}</p>
                <p><strong>${t("payment")}:</strong> ${escapeHTML(item.paymentMethod)}</p>
                <p><strong>${t("paymentReference")}:</strong> ${escapeHTML(item.paymentReference || "-")}</p>
                <p><strong>${t("registrationDate")}:</strong> ${escapeHTML(item.createdAt || "-")}</p>
                <span class="status-label">${t(item.status.toLowerCase())}</span>
            </div>

            <div class="admin-actions">
                <button class="success-button"
                    data-action="update-registration"
                    data-status="Confirmed"
                    data-id="${escapeHTML(item.id)}">
                    ${t("confirm")}
                </button>

                <button class="danger-button"
                    data-action="update-registration"
                    data-status="Rejected"
                    data-id="${escapeHTML(item.id)}">
                    ${t("reject")}
                </button>
            </div>
        </article>
    `).join("");
}

function updateRegistration(id, status) {
    const registrations = readData(DB.registrations, []).map(item => {
        return item.id === id ? { ...item, status } : item;
    });

    saveData(DB.registrations, registrations);
    renderDashboard();
}

/* =========================================================
   FEEDBACK MANAGEMENT
   ========================================================= */

function renderAdminFeedback() {
    const container = document.getElementById("adminFeedbackList");
    const feedback = readData(DB.feedback, []);

    if (!feedback.length) {
        container.innerHTML = `<p class="empty-state">${t("noData")}</p>`;
        return;
    }

    container.innerHTML = feedback.map(item => `
        <article class="admin-item">
            <div>
                <h3>${escapeHTML(item.name)}</h3>
                <p>${escapeHTML(item.message)}</p>
                <span class="status-label">${t(item.status.toLowerCase())}</span>
            </div>

            <div class="admin-actions">
                <button class="primary-button"
                    data-action="toggle-feedback"
                    data-id="${escapeHTML(item.id)}">
                    ${item.status === "Published" ? t("hide") : t("publish")}
                </button>

                <button class="danger-button"
                    data-action="delete-feedback"
                    data-id="${escapeHTML(item.id)}">
                    ${t("delete")}
                </button>
            </div>
        </article>
    `).join("");
}

function toggleFeedback(id) {
    const feedback = readData(DB.feedback, []).map(item => {
        if (item.id === id) {
            return {
                ...item,
                status: item.status === "Published" ? "Hidden" : "Published"
            };
        }

        return item;
    });

    saveData(DB.feedback, feedback);
    renderDashboard();
}

function deleteFeedback(id) {
    if (!confirm(t("confirmDelete"))) return;

    const feedback = readData(DB.feedback, []).filter(item =>
        item.id !== id
    );

    saveData(DB.feedback, feedback);
    renderDashboard();
}

/* =========================================================
   PAYMENT SETTINGS
   ========================================================= */

function loadSettings() {
    const settings = readData(DB.settings, {});

    document.getElementById("moncashNumber").value =
        settings.moncashNumber || "";

    document.getElementById("natcashNumber").value =
        settings.natcashNumber || "";
}

function saveSettings(event) {
    event.preventDefault();

    const settings = {
        moncashNumber: document.getElementById("moncashNumber").value.trim(),
        natcashNumber: document.getElementById("natcashNumber").value.trim()
    };

    saveData(DB.settings, settings);

    alert(t("saved"));
}

/* =========================================================
   EVENT LISTENERS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    applyAdminLanguage();

    document.getElementById("loginForm")
        .addEventListener("submit", handleLogin);

    document.getElementById("adminLanguage")
        .addEventListener("change", event => {
            changeAdminLanguage(event.target.value);
        });

    document.getElementById("logoutButton")
        .addEventListener("click", logout);

    document.getElementById("addActivityButton")
        .addEventListener("click", showActivityForm);

    document.getElementById("cancelActivityButton")
        .addEventListener("click", resetActivityForm);

    document.getElementById("activityForm")
        .addEventListener("submit", handleActivitySave);

    document.getElementById("settingsForm")
        .addEventListener("submit", saveSettings);

    document.getElementById("activityImage")
        .addEventListener("input", updateImagePreview);

    document.querySelectorAll(".side-link").forEach(button => {
        button.addEventListener("click", () => {
            openPage(button.dataset.page);
        });
    });

    document.addEventListener("click", event => {
        const button = event.target.closest("[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const id = button.dataset.id;

        if (action === "edit-activity") editActivity(id);
        if (action === "delete-activity") deleteActivity(id);

        if (action === "update-registration") {
            updateRegistration(id, button.dataset.status);
        }

        if (action === "toggle-feedback") toggleFeedback(id);
        if (action === "delete-feedback") deleteFeedback(id);
    });

    if (sessionStorage.getItem("triply_admin_logged") === "true") {
        showDashboard();
    }
});