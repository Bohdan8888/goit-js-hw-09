
const form = document.querySelector(".feedback-form");
const storageKey = "feedback-form-state";
const formState = { email: "", message: "" };
const { email, message } = form.elements;

const savedState = localStorage.getItem(storageKey);

if (savedState !== null) {
  try {
    const draft = JSON.parse(savedState);
    formState.email = typeof draft?.email === "string" ? draft.email.trim() : "";
    formState.message = typeof draft?.message === "string" ? draft.message.trim() : "";
  } catch {
    localStorage.removeItem(storageKey);
  }
}

email.value = formState.email;
message.value = formState.message;

form.addEventListener("input", ({ target }) => {
  if (target !== email && target !== message) return;

  formState[target.name] = target.value.trim();
  localStorage.setItem(storageKey, JSON.stringify(formState));
});

form.addEventListener("submit", event => {
  event.preventDefault();

  formState.email = email.value.trim();
  formState.message = message.value.trim();

  if (!formState.email || !formState.message) {
    alert("Fill please all fields");
    return;
  }

  console.log({ ...formState });
  localStorage.removeItem(storageKey);
  formState.email = "";
  formState.message = "";
  form.reset();
});
