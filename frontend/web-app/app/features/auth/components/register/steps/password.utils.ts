const requirements = [
  { re: /[0-9]/, label: 'Includes number' },
  { re: /[a-z]/, label: 'Includes lowercase letter' },
  { re: /[A-Z]/, label: 'Includes uppercase letter' },
  { re: /[$&+,:;=?@#|'<>.^*()%!-]/, label: 'Includes special symbol' },
];

/**
 * Scores password strength for the strength meter.
 *
 * @param password - The password to check.
 * @returns 10 if shorter than 8 characters. Otherwise 10 plus 25 for each
 * rule met (number, lowercase, uppercase, special symbol), up to 110.
 *
 * This doesn't validate the password or enforce a maximum length.
 */
export function getStrength(password: string): number {
  if (password.length < 8) {
    return 10;
  }

  return requirements.filter((r) => r.re.test(password)).length * 25;
}

export function getStrengthColor(strength: number) {
  switch (true) {
    case strength < 50:
      return 'red';
    case strength < 75:
      return 'orange';
    case strength < 100:
      return 'yellow';
    default:
      return 'teal';
  }
}
