const addNewLanguage = (languages, language) => {
  const languageTitleElement = document.createElement("div");
  const controlsElement = document.createElement("div");
  const newLanguageElement = document.createElement("div");

  languageTitleElement.textContent = language.label;
  languageTitleElement.className = "language-title";
  controlsElement.className = "language-controls";

  const controlElementInner = document.createElement("img");
  controlElementInner.src = "assets/delete.png";
  controlElementInner.title = 'delete';
  controlElementInner.addEventListener("click", onDelete);
  controlsElement.appendChild(controlElementInner);

  newLanguageElement.id = "language-" + language.code;
  newLanguageElement.className = "language";
  newLanguageElement.setAttribute("code", language.code);

  newLanguageElement.appendChild(languageTitleElement);
  newLanguageElement.appendChild(controlsElement);
  languages.appendChild(newLanguageElement);
};

const viewLanguages = (currentLanguages = []) => {
  console.log(`currentLanguages is: ${JSON.stringify(currentLanguages)}`);
  const languagesElement = document.getElementById("languages");
  languagesElement.innerHTML = "";

  if (currentLanguages.length > 0) {
    for (let i = 0; i < currentLanguages.length; i++) {
      const language = currentLanguages[i];
      addNewLanguage(languagesElement, language);
    }
  } else {
    languagesElement.innerHTML = '<i class="row">No languages to show</i>';
  }

  return;
};

const onDelete = async e => {
  const languageCode = e.target.parentNode.parentNode.getAttribute("code");
  const languageElementToDelete = document.getElementById(
    "language-" + languageCode
  );

  languageElementToDelete.parentNode.removeChild(languageElementToDelete);

  chrome.storage.sync.get(['languages'], (data) => {
    const currentLanguages = data['languages'] ? JSON.parse(data['languages']) : [];

    const currentLanguagesFiltered = currentLanguages.filter((b) => b.code != languageCode);
    chrome.storage.sync.set({ ['languages']: JSON.stringify(currentLanguagesFiltered) });
    viewLanguages(currentLanguagesFiltered);
  })
};

document.addEventListener("DOMContentLoaded", async () => {
  chrome.storage.sync.get(['languages'], (data) => {
    const currentLanguages = data['languages'] ? JSON.parse(data['languages']) : [];

    viewLanguages(currentLanguages);
  });
});


const button = document.getElementById('button-add').addEventListener('click', async () => {
  const currentLanguages = await new Promise((resolve) => {
    chrome.storage.sync.get(['languages'], (obj) => {
      resolve(obj['languages'] ? JSON.parse(obj['languages']) : []);
    })
  });

  const newLanguage = {
    code: document.getElementById('language-input-code').value,
    label: document.getElementById('language-input').value,
  }

  chrome.storage.sync.set({
    ['languages']: JSON.stringify([...currentLanguages, newLanguage].sort((a, b) => a.code - b.code))
  });

  viewLanguages([...currentLanguages, newLanguage].sort((a, b) => a.code - b.code))
})