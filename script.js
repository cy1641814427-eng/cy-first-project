const messageInput = document.querySelector("#message");
const messageForm = document.querySelector("#message-form");
const messageError = document.querySelector("#message-error");
const result = document.querySelector(".result");
const output = document.querySelector("#output");

function setError(hasError) {
  messageInput.setAttribute("aria-invalid", String(hasError));
  messageError.hidden = !hasError;
}

messageInput.addEventListener("input", () => {
  if (messageInput.value.trim()) {
    setError(false);
  }
});

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = messageInput.value.trim();

  if (!message) {
    setError(true);
    result.hidden = true;
    messageInput.focus();
    return;
  }

  setError(false);
  output.textContent = message;
  result.hidden = false;
});
