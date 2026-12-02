// Add optional FAQ controls without changing the questions themselves.
const faq = document.querySelector(".faq");

if (faq) {
  const questions = faq.querySelectorAll("details");

  const controls = document.createElement("div");
  controls.className = "faq-actions";

  const showAll = document.createElement("button");
  showAll.type = "button";
  showAll.textContent = "Show all answers";

  const hideAll = document.createElement("button");
  hideAll.type = "button";
  hideAll.textContent = "Hide all answers";

  showAll.addEventListener("click", function () {
    questions.forEach(function (question) {
      question.open = true;
    });
  });

  hideAll.addEventListener("click", function () {
    questions.forEach(function (question) {
      question.open = false;
    });
  });

  controls.appendChild(showAll);
  controls.appendChild(hideAll);
  faq.insertBefore(controls, questions[0]);
}
