// Frontend validation is for fast feedback only. The API re-validates everything.
export const isKuEmail = (v) => /^[^\s@]+@(students\.)?ku\.ac\.ke$/i.test((v || '').trim());

export const normalizePhone = (v) => {
  const d = (v || '').replace(/[\s-]/g, '');
  if (/^\+254[17]\d{8}$/.test(d)) return `0${d.slice(4)}`;
  if (/^254[17]\d{8}$/.test(d)) return `0${d.slice(3)}`;
  return d;
};
export const isKenyanPhone = (v) => /^0[17]\d{8}$/.test(normalizePhone(v));

export const passwordChecks = (pw = '') => ({
  length: pw.length >= 8,
  lower: /[a-z]/.test(pw),
  upper: /[A-Z]/.test(pw),
  number: /\d/.test(pw),
});
export const passwordScore = (pw) => Object.values(passwordChecks(pw)).filter(Boolean).length;
export const isStrongPassword = (pw) => passwordScore(pw) === 4;

export const validateLogin = ({ email, password }) => {
  const e = {};
  if (!email.trim()) e.email = 'Enter your student email.';
  else if (!isKuEmail(email)) e.email = 'Use your KU email, e.g. name@students.ku.ac.ke.';
  if (!password) e.password = 'Enter your password.';
  return e;
};

export const validateRegister = (v) => {
  const e = {};
  if (v.fullName.trim().split(/\s+/).filter(Boolean).length < 2) e.fullName = 'Enter your first and last name.';
  if (!v.email.trim()) e.email = 'Enter your student email.';
  else if (!isKuEmail(v.email)) e.email = 'Use your KU email, e.g. name@students.ku.ac.ke.';
  if (!isKenyanPhone(v.phone)) e.phone = 'Enter a valid Kenyan number, e.g. 0712 345 678.';
  if (!isStrongPassword(v.password)) e.password = 'Use 8+ characters with upper and lower case letters and a number.';
  if (v.confirm !== v.password) e.confirm = 'Passwords do not match.';
  if (!v.terms) e.terms = 'Please accept the terms to continue.';
  return e;
};

// Maps the API's validation error list [{field, message}] to { field: message }.
export const apiFieldErrors = (err) =>
  (err.errors || []).reduce((acc, x) => ({ ...acc, [x.field]: x.message }), {});
