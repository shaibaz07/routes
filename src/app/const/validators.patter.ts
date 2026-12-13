export class CustomRegex {
  // Strong password: min 8 chars, 1 lowercase, 1 uppercase, 1 digit, 1 special char
  static password = '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$';

  // Sirf alphabets (A-Z, a-z)
  static onlyText = '^[a-zA-Z]+$';

  // Sirf numbers (0-9)
  static onlyNums = '^[0-9]+$';

  // 10-digit mobile number
  static mobile = '^[0-9]{10}$';

  // Username: letters, numbers, underscore (3 se 16 chars)
  static username = '^[a-zA-Z]*$';

  // Standard email pattern
  static email = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$';
}