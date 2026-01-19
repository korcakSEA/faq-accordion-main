const faqButtons = document.querySelectorAll('button[type="button"]');

faqButtons.forEach(faqButton => {
  faqButton.addEventListener('click', () => {

    const isExpanded = faqButton.getAttribute('aria-expanded') === 'true';
    // closest() searches up the DOM tree from the current element and finds the nearest ancestor that matches a selector. like bubble up
    const faqArticle = faqButton.closest('article');

    if (isExpanded) {
      faqButton.setAttribute('aria-expanded', "false");
      faqArticle.classList.remove('is-open');
      faqButton.querySelector('img').src = "./assets/images/icon-plus.svg";
    } else {
      // Reset for every button
      faqButtons.forEach(faqBtn => {
        faqBtn.setAttribute('aria-expanded', "false");
        faqBtn.closest('article').classList.remove('is-open');
        faqBtn.querySelector('img').src = "./assets/images/icon-plus.svg";
      });
      // activate just active button
      faqButton.setAttribute('aria-expanded', "true");
      faqArticle.classList.add('is-open');
      faqButton.querySelector('img').src = "./assets/images/icon-minus.svg";
    }
  })
});
