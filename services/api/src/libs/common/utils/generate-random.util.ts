export function generateSixDigitNumberInRange(
  min: number = 100000,
  max: number = 999999
): number {
  // Validate that numbers are six-digit values
  if (min < 100000 || max > 999999 || min > max) {
    throw new Error(
      'Invalid range. Min and max must be six-digit numbers'
    )
  }

  return Math.floor(Math.random() * (max - min + 1)) + min
}
