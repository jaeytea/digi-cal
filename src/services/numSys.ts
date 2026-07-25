export function convertBase(
  value: string,
  fromRadix: number,
  toRadix: number,
): string {
  const decimal = parseInt(value, fromRadix);
  if (isNaN(decimal)) {
    throw new Error(`"${value}" is not valid in base ${fromRadix}`);
  }
  return decimal.toString(toRadix);
}
