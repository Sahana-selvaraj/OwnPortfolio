const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  navigation.classList.toggle('open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
    menuButton.focus();
  }
});

const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const body = [
    name ? `Name: ${name}` : '',
    email ? `Email: ${email}` : '',
    message,
  ].filter(Boolean).join('\n\n');
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: 'sahanawk23@gmail.com',
    su: name ? `Portfolio message from ${name}` : 'Portfolio message',
    body,
  });
  window.location.href = `https://mail.google.com/mail/?${params.toString()}`;
});

const assistantToggle = document.querySelector('#assistant-toggle');
const assistantPanel = document.querySelector('#assistant-panel');
const assistantClose = document.querySelector('#assistant-close');
const assistantForm = document.querySelector('#assistant-form');
const assistantQuestion = document.querySelector('#assistant-question');
const assistantMessages = document.querySelector('#assistant-messages');

function setAssistantOpen(isOpen) {
  assistantPanel.hidden = !isOpen;
  assistantToggle.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) assistantQuestion.focus();
  else assistantToggle.focus();
}

assistantToggle.addEventListener('click', () => {
  setAssistantOpen(assistantPanel.hidden);
});

assistantClose.addEventListener('click', () => setAssistantOpen(false));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !assistantPanel.hidden) setAssistantOpen(false);
});

function addAssistantMessage(text, type) {
  const message = document.createElement('div');
  message.className = `assistant-message assistant-${type}`;
  message.textContent = text;
  assistantMessages.append(message);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function answerAboutSahana(question) {
  const text = question.toLowerCase();
  if (/project|portfolio|built|work|apps?|learnify|admission|calcpro|calculator|imageverse|gallery|photography|vibeflow|music/.test(text)) {
    if (/all|every|each|list|overview|summary/.test(text)) return 'Here are all five projects:\n\n1. Learnify — cloud-based e-learning with enrollment, resources, quizzes, progress tracking, and certificates. Stack: PHP, MySQL, AWS EC2, RDS, S3, and IAM.\n\n2. Admission Marketing Intelligence — full-stack lead management and admission analytics with role-based workflows, dashboards, SHAP explanations, and an XGBoost conversion model that reached 93.18% accuracy on a stratified holdout set. Stack: Python, FastAPI, scikit-learn, XGBoost, SHAP, SvelteKit, TypeScript, PostgreSQL, and SQLite.\n\n3. CalcPro — scientific calculator for arithmetic, trigonometry, logarithms, powers, constants, and factorials, with safe expression parsing, history, keyboard input, and daily challenges. Stack: HTML, CSS, JavaScript, and browser local storage.\n\n4. ImageVerse — photography gallery with collections, search, category filters, sorting, and an accessible lightbox with keyboard and swipe navigation. Stack: HTML, CSS, JavaScript, and browser local storage.\n\n5. VibeFlow — browser music player with playlists, mood mixes, search, and playback of user-loaded audio files. Stack: HTML, CSS, JavaScript, Web Audio API, and local storage.';
    if (/learnify/.test(text)) return 'Learnify is a cloud-based e-learning platform with registration, course enrollment, learning resources, quizzes, progress tracking, and automated certificates. Stack: PHP, MySQL, AWS EC2, RDS, S3, and IAM.';
    if (/admission|marketing|xgboost|shap/.test(text)) return 'Admission Marketing Intelligence is a full-stack lead management and analytics platform with role-based workflows, dashboards, and SHAP explanations. Its XGBoost conversion model reached 93.18% accuracy on a stratified holdout set. Stack: Python, FastAPI, scikit-learn, XGBoost, SHAP, SvelteKit, TypeScript, PostgreSQL, and SQLite.';
    if (/calcpro|calculator/.test(text)) return 'CalcPro is a scientific calculator for arithmetic, trigonometry, logarithms, powers, constants, and factorials. It includes safe expression parsing, history, keyboard input, and daily challenges. Stack: HTML, CSS, JavaScript, and browser local storage.';
    if (/imageverse|gallery|photography/.test(text)) return 'ImageVerse is a photography gallery with collections, search, category filters, sorting, and an accessible lightbox with keyboard and swipe navigation. Stack: HTML, CSS, JavaScript, and browser local storage.';
    if (/vibeflow|music/.test(text)) return 'VibeFlow is a browser music player with playlists, mood mixes, search, and playback for user-loaded audio files. Stack: HTML, CSS, JavaScript, Web Audio API, and local storage.';
    return 'Sahana’s five projects are Learnify (e-learning), Admission Marketing Intelligence (lead analytics), CalcPro (scientific calculator), ImageVerse (photography gallery), and VibeFlow (music player). Ask “Tell me about every project” for descriptions and technologies.';
  }
  if (/skill|technology|tech stack|tools|languages|framework/.test(text)) return 'Here are Sahana’s skills:\n\n• Frontend Technologies: HTML5, CSS3, JavaScript.\n• Frameworks & Libraries: Svelte, SvelteKit.\n• CSS Frameworks: Tailwind CSS, Bootstrap 5.\n• UI Development: Responsive Web Design, Component-Based Architecture, DOM Manipulation, UI/UX Fundamentals.\n• API Integration: REST APIs, JSON.\n• Backend Fundamentals: Python, FastAPI, PHP.\n• Database: MySQL, PostgreSQL.\n• Developer Tools: Git, GitHub, VS Code.\n• Deployment: Vercel, AWS.';
  if (/mca|master of computer applications|postgraduate/.test(text)) return 'Sahana is pursuing a Master of Computer Applications (MCA) at Sona College of Technology, from 2025 to the present. GPA: 7.2/10.';
  if (/b\.?sc|bachelor|undergraduate|computer science/.test(text)) return 'Sahana earned a B.Sc. in Computer Science from Cauvery College for Women, from 2022 to 2025. GPA: 7.9/10.';
  if (/education|study|college|degree|gpa/.test(text)) return 'Sahana’s education and training:\n\n• MCA, Sona College of Technology — 2025 to present; GPA 7.2/10.\n• B.Sc. in Computer Science, Cauvery College for Women — 2022 to 2025; GPA 7.9/10.\n• Web development internship, E-Soft IT Solution, Trichy — 15 days; HTML, CSS, JavaScript, Dreamweaver, and XAMPP.';
  if (/experience|intern|job|career/.test(text)) return 'Sahana completed a 15-day web development internship at E-Soft IT Solution in Trichy, working with HTML, CSS, JavaScript, Dreamweaver, and XAMPP.';
  if (/contact|email|phone|reach|hire|location/.test(text)) return 'Sahana is based in Kallakurichi, Tamil Nadu, India and is open to opportunities. Email: sahanawk23@gmail.com · Phone: +91 97915 52568.';
  if (/about|who|sahana|bio|frontend/.test(text)) return 'Sahana S is an MCA candidate and frontend developer who builds responsive, accessible digital experiences. She is especially interested in frontend engineering, AI tools, and predictive analytics.';
  return 'I can answer questions about Sahana’s projects, skills, education, experience, or contact details. Try asking “What projects has Sahana built?”';
}
function submitAssistantQuestion(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;
  addAssistantMessage(cleanQuestion, 'user');
  addAssistantMessage(answerAboutSahana(cleanQuestion), 'reply');
  assistantQuestion.value = '';
  assistantQuestion.focus();
}

assistantForm.addEventListener('submit', (event) => {
  event.preventDefault();
  submitAssistantQuestion(assistantQuestion.value);
});






