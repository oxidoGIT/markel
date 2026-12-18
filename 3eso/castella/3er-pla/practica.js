for (const form of document.querySelectorAll("form[data-answer]")) {
  const feedback = form.querySelector(".feedback");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answer = new FormData(form).get("answer");
    const correct = answer === form.dataset.answer;
    feedback.textContent = correct ? "¡Correcto! Puedes revisar la explicación." : "Inténtalo de nuevo. Puedes abrir la pista.";
    feedback.dataset.state = correct ? "correct" : "incorrect";
  });
}
