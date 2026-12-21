export const AUTH_TEXT = {
  login: {
    title: 'Welcome back',
    subtitle: 'Sign in to your account',

    username: {
      label: 'Username',
      placeholder: 'Enter your username',
    },

    password: {
      label: 'Password',
      placeholder: 'Enter your password',
    },

    remember: {
      label: 'Remember me',
    },

    buttonLabel: 'Sign in',

    error: {
      username: 'Username is required',
      password: 'Password is required',
    },
  },

  signupPrompt: {
    message: 'Dont have an account?  ',
    label: 'Create one',
    warning: 'Demo accounts may be wiped',
  },

  register: {
    title: 'Register',
    subtitle: 'Create your account',

    username: {
      label: 'Username',
      description: '3-20 characters: lowercase letters, numbers, underscore.',
      placeholder: 'e.g. john_doe',
    },

    password: {
      label: 'Password',
      description:
        '8-20 characters: lowercase letters, numbers, special characters.',
    },

    password_confirmation: {
      label: 'Confirm Password',
      description: 'Passwords must match.',
    },

    buttonLabel: {
      back: 'Back',
      next: 'Next',
      submit: 'Register',
    },

    errors: {
      usernameUppercase: 'Usernames must be lowercase only',
      usernameFormat:
        '3-20 characters. Lowercase letters, numbers, and underscore only.',
      passwordLength: 'At least 8 characters',
      passwordMismatch: 'Passwords do not match',
      recoveryNotSaved: 'Confirm you saved it',
    },
  },
};
