const numberPattern = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/;

for (const form of document.querySelectorAll("form[data-answer]")) {
  const feedback = form.querySelector(".feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answer = new FormData(form).get("answer")?.trim().replace(/^−/, "-") ?? "";
    const expected = form.dataset.answer;
    const isNumber = form.dataset.kind === "number";

    if (isNumber && !numberPattern.test(answer)) {
      feedback.textContent = "Escriu un nombre.";
      feedback.dataset.state = "incorrect";
      return;
    }

    const correct = isNumber ? Number(answer.replace(",", ".")) === Number(expected) : answer === expected;
    feedback.textContent = correct ? "Correcte! Pots revisar el procediment a la solució." : "Torna-ho a provar. Pots obrir la pista.";
    feedback.dataset.state = correct ? "correct" : "incorrect";
  });
}
