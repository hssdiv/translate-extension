const getButtonHtml = (languageCode, languageText) => `<button class="VfPpkd-AznF2e VfPpkd-AznF2e-OWXEXe-jJNx8e-QBLLGd JJYS0b V0XHEd Ose4Jf LxQvde" role="tab"
    aria-selected="false" tabindex="-1" id="i15" jscontroller="t1sulf"
    jsaction="click:cOuCgd; mousedown:UX7yZ; mouseup:lbsD7e; mouseenter:tfO1Yc; mouseleave:JywGue; touchstart:p6p2H; touchmove:FwuNnf; touchend:yfqBxc; touchcancel:JMtRjd; focus:AHmuwe; blur:O22p3e;"
    data-language-code="${languageCode}" data-disable-idom="true" data-skip-focus-on-activate="true" jsshadow=""><span
      class="VfPpkd-N5Lhkf"><span class="VfPpkd-jY41G-V67aGc" jsname="V67aGc">${languageText}</span></span><span
      class="VfPpkd-AznF2e-uDEFge PRdtG p4biwf" jscontroller="JH2zc" jsname="s3t1lf"><span
        class="VfPpkd-AznF2e-wEcVzc VfPpkd-AznF2e-wEcVzc-OWXEXe-NowJzb" jsname="bN97Pc"></span></span><span
      class="VfPpkd-YVzG2b" jsname="ksKsZd"></span>
    <div class="VfPpkd-wJCpie-LhBDec"></div>
  </button>
`

const fallbackLanguages = [
  { code: 'es', label: 'Spanish' },
  { code: 'fr', label: 'French' },
  { code: 'nl', label: 'Dutch' },
  { code: 'pl', label: 'Polish' },
  { code: 'pt-PT', label: 'Portuguese (Portugal)' },
]

const onPageLoaded = async () => {
  const allLanguages = [];

  const savedLanguages = await new Promise((resolve) => {
    chrome.storage.sync.get(['languages'], (data) => {
      const currentLanguages = data['languages'] ? JSON.parse(data['languages']) : [];
      resolve(currentLanguages);
    });
  })
  console.log(`savedLanguages is: ${JSON.stringify(savedLanguages)}`);
  let finalLanguages;
  if (savedLanguages?.length) {
    finalLanguages = savedLanguages;
  } else {
    finalLanguages = fallbackLanguages
  }

  finalLanguages.forEach(saveLanguage => {
      allLanguages.push({
        code: saveLanguage.code,
        button: getButtonHtml(saveLanguage.code, saveLanguage.label),
      })
    })

  const spanContainer = document.getElementsByClassName("VfPpkd-AznF2e-LUERP-bN97Pc")[1];

  const existingLanguageButtons = spanContainer.getElementsByTagName('button');

  const existingLanguageCodes = [];

  for (let existingButton of existingLanguageButtons) {
    const existingLanguageCodeAttibute = existingButton.getAttribute('data-language-code')
    existingLanguageCodes.push(existingLanguageCodeAttibute);
  }

  const languagesToAdd = allLanguages.filter(language => !existingLanguageCodes.includes(language.code))
  languagesToAdd.forEach(languageToAdd => {
    spanContainer.insertAdjacentHTML('beforeend', languageToAdd.button);
  })
}

document.onclick = onPageLoaded
onPageLoaded();