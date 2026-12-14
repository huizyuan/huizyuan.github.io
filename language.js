const languageLink = document.querySelector('.language-switch');
const alternatePage = new URL(languageLink.href);

function keepCurrentSection() {
  alternatePage.hash = window.location.hash;
  languageLink.href = alternatePage.href;
}

keepCurrentSection();
window.addEventListener('hashchange', keepCurrentSection);
