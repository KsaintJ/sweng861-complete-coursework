import { createValidationError, ERROR_TYPES } from '../error/errorHandler';

export const validateArticle = (data) => {
  const errors = {};

  if (!data.title?.trim()) {
    errors.title = 'Title is required';
  } else if (data.title.length > 100) {
    errors.title = 'Title must be less than 100 characters';
  }

  if (!data.description?.trim()) {
    errors.description = 'Description is required';
  } else if (data.description.length > 500) {
    errors.description = 'Description must be less than 500 characters';
  }

  if (Object.keys(errors).length > 0) {
    throw createValidationError(errors);
  }

  return true;
};

export const validateMFA = (code) => {
  const errors = {};

  if (!code?.trim()) {
    errors.code = 'MFA code is required';
  } else if (!/^\d{6}$/.test(code)) {
    errors.code = 'MFA code must be 6 digits';
  }

  if (Object.keys(errors).length > 0) {
    throw createValidationError(errors);
  }

  return true;
};

export const validateLogin = (credentials) => {
  const errors = {};

  if (!credentials.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
    errors.email = 'Email format is invalid';
  }

  if (!credentials.password?.trim()) {
    errors.password = 'Password is required';
  } else if (credentials.password.length < 8) {
    errors.password = 'Password must be at least 8 characters';
  } else if (!/[A-Z]/.test(credentials.password)) {
    errors.password = 'Password must contain at least one uppercase letter';
  } else if (!/[0-9]/.test(credentials.password)) {
    errors.password = 'Password must contain at least one number';
  }

  if (Object.keys(errors).length > 0) {
    throw createValidationError(errors);
  }

  return true;
};

// Add these functions to the end of src/services/validation/inputValidation.js

/**
 * Validates an email address
 * @param {string} email - The email to validate
 * @returns {boolean} - Whether the email is valid
 */
export const validateEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates a password
 * @param {string} password - The password to validate
 * @returns {boolean} - Whether the password is valid
 */
export const validatePassword = (password) => {
  if (!password) return false;
  // Require at least 8 characters, one uppercase, one lowercase, and one number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
};

/**
 * Validates a username
 * @param {string} username - The username to validate
 * @returns {boolean} - Whether the username is valid
 */
export const validateUsername = (username) => {
  if (!username) return false;
  // Require at least 3 characters, only alphanumeric and underscore
  const usernameRegex = /^[a-zA-Z0-9_]{3,}$/;
  return usernameRegex.test(username);
};

/**
 * Validates a form
 * @param {Object} form - The form to validate
 * @returns {Object} - Object with isValid flag and errors
 */
export const validateForm = (form) => {
  const errors = {};
  
  if (form.username && !validateUsername(form.username)) {
    errors.username = 'Invalid username';
  }
  
  if (form.email && !validateEmail(form.email)) {
    errors.email = 'Invalid email';
  }
  
  if (form.password && !validatePassword(form.password)) {
    errors.password = 'Invalid password';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};