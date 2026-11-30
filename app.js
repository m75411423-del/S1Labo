// 1) Crée un projet Supabase, puis colle ici son URL et sa clé anon publique.
// Ne mets JAMAIS une clé service_role ou un mot de passe dans ce fichier.
const SUPABASE_URL = "https://lgyurektksbfacynijyi.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Dlb0157hI9WRPS3DOS5Mqg_O1YMtK1T";

const configured = SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("VOTRE-PROJET") &&
  !SUPABASE_ANON_KEY.includes("VOTRE_CLE");

const supabaseClient = configured && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const modal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");
const formMessage = document.getElementById("formMessage");
const nameLabel = document.getElementById("nameLabel");
const fullName = document.getElementById("fullName");
const password = document.getElementById("password");
const authTitle = document.getElementById("authTitle");
const authIntro = document.getElementById("authIntro");
const authSubmit = document.getElementById("authSubmit");
const authSwitch = document.getElementById("authSwitch");
const dashboard = document.getElementById("dashboard");
let authMode = "signup";

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}
function openModal(mode = "signup") {
  authMode = mode;
  const signup = mode === "signup";
  authTitle.textContent = signup ? "Crée ton espace." : "Content de te revoir.";
  authIntro.textContent = signup
    ? "Inscris-toi pour accéder aux cours et aux exercices corrigés."
    : "Connecte-toi pour retrouver ton espace de révision.";
  authSubmit.innerHTML = signup ? "Créer mon compte <span>→</span>" : "Me connecter <span>→</span>";
  nameLabel.classList.toggle("hidden", !signup);
  fullName.required = signup;
  password.autocomplete = signup ? "new-password" : "current-password";
  authSwitch.innerHTML = signup
    ? 'Tu as déjà un compte ? <button type="button" id="switchToLogin">Se connecter</button>'
    : 'Pas encore de compte ? <button type="button" id="switchToSignup">Créer un compte</button>';
  document.getElementById("switchToLogin")?.addEventListener("click", () => openModal("login"));
  document.getElementById("switchToSignup")?.addEventListener("click", () => openModal("signup"));
  formMessage.textContent = "";
  formMessage.className = "form-message";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
function showDashboard(user) {
  document.querySelector("main").classList.add("hidden");
  document.querySelector("footer").classList.add("hidden");
  dashboard.classList.remove("hidden");
  const label = user?.user_metadata?.full_name || user?.email?.split("@")[0] || "élève";
  document.getElementById("userName").textContent = label;
}
function showLanding() {
  document.querySelector("main").classList.remove("hidden");
  document.querySelector("footer").classList.remove("hidden");
  dashboard.classList.add("hidden");
}

document.getElementById("loginOpen").addEventListener("click", () => openModal("login"));
["signupOpen", "heroSignup", "methodSignup", "bottomSignup"].forEach(id =>
  document.getElementById(id).addEventListener("click", () => openModal("signup"))
);
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("matieres").scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll(".gated-link").forEach(button =>
  button.addEventListener("click", () => openModal("signup"))
);

authForm.addEventListener("submit", async event => {
  event.preventDefault();
  formMessage.className = "form-message";
  if (!supabaseClient) {
    formMessage.textContent = "La connexion sera activée après la configuration de Supabase. Consulte le fichier README.md.";
    return;
  }
  authSubmit.disabled = true;
  authSubmit.textContent = "Patiente un instant…";
  const email = document.getElementById("email").value.trim();
  const pass = password.value;
  try {
    if (authMode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({
        email, password: pass,
        options: { data: { full_name: fullName.value.trim() } }
      });
      if (error) throw error;
      formMessage.textContent = data.session
        ? "Compte créé ! Ton espace est prêt."
        : "Compte créé. Vérifie ta boîte e-mail pour confirmer ton inscription.";
      formMessage.classList.add("success");
      if (data.session) { closeModal(); showDashboard(data.user); }
    } else {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password: pass });
      if (error) throw error;
      closeModal();
      showDashboard(data.user);
    }
  } catch (error) {
    formMessage.textContent = error.message || "Une erreur est survenue. Réessaie.";
  } finally {
    authSubmit.disabled = false;
    authSubmit.innerHTML = authMode === "signup" ? "Créer mon compte <span>→</span>" : "Me connecter <span>→</span>";
  }
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  if (supabaseClient) await supabaseClient.auth.signOut();
  showLanding();
  showToast("Tu es déconnecté.");
});

if (supabaseClient) {
  supabaseClient.auth.getSession().then(({ data }) => {
    if (data.session) showDashboard(data.session.user);
  });
  supabaseClient.auth.onAuthStateChange((_event, session) => {
    if (session) showDashboard(session.user);
  });
}
