export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  messageMin: 10,
  messageMax: 5000,
};

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// Cleans the input and returns { values, errors }. No errors means it's valid.
export function validateContact(input) {
  const values = {
    name: String(input.name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    subject: String(input.subject ?? "").trim(),
    message: String(input.message ?? "").trim(),
  };

  const errors = {};

  if (!values.name) {
    errors.name = "Please enter your name.";
  } else if (values.name.length > CONTACT_LIMITS.name) {
    errors.name = `Your name must be ${CONTACT_LIMITS.name} characters or fewer.`;
  }

  if (!values.email) {
    errors.email = "Please enter your email address.";
  } else if (
    values.email.length > CONTACT_LIMITS.email ||
    !EMAIL_PATTERN.test(values.email)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject) {
    errors.subject = "Please enter a subject.";
  } else if (values.subject.length > CONTACT_LIMITS.subject) {
    errors.subject = `The subject must be ${CONTACT_LIMITS.subject} characters or fewer.`;
  }

  if (values.message.length < CONTACT_LIMITS.messageMin) {
    errors.message = `Please write at least ${CONTACT_LIMITS.messageMin} characters.`;
  } else if (values.message.length > CONTACT_LIMITS.messageMax) {
    errors.message = `Your message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`;
  }

  return { values, errors };
}