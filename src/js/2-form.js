const storageKey = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const { email, message } = form.elements;

function readDraft() {
  try {
    const savedDraft = JSON.parse(localStorage.getItem(storageKey));

    return {
      email: typeof savedDraft?.email === 'string' ? savedDraft.email : '',
      message:
        typeof savedDraft?.message === 'string' ? savedDraft.message : '',
    };
  } catch {
    return { email: '', message: '' };
  }
}

function readForm() {
  return {
    email: email.value.trim(),
    message: message.value.trim(),
  };
}

const draft = readDraft();
email.value = draft.email;
message.value = draft.message;

form.addEventListener('input', () => {
  localStorage.setItem(storageKey, JSON.stringify(readForm()));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const formData = readForm();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);
  localStorage.removeItem(storageKey);
  form.reset();
});
