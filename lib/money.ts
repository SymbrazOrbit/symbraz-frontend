// Decimal-string helpers for wallet amounts.
//
// The API sends and expects monetary values as decimal strings (for example
// "5000.00"). These helpers compare and subtract them with BigInt arithmetic
// so no floating-point maths is involved. Number() is only ever used inside
// formatMoney(), for display.

const DECIMAL_PATTERN = /^(\d+)(?:\.(\d+))?$/;

interface ParsedDecimal {
  int: string;
  frac: string;
}

const ZERO: ParsedDecimal = { int: "0", frac: "" };

function parseDecimal(value: string): ParsedDecimal | null {
  const match = DECIMAL_PATTERN.exec(value.trim());
  if (!match) return null;
  return { int: match[1], frac: match[2] ?? "" };
}

function scaled(parsed: ParsedDecimal, scale: number): bigint {
  return BigInt(parsed.int + parsed.frac.padEnd(scale, "0"));
}

/** Compare two decimal strings. Unparseable input is treated as zero. */
export function compareDecimal(a: string, b: string): -1 | 0 | 1 {
  const pa = parseDecimal(a) ?? ZERO;
  const pb = parseDecimal(b) ?? ZERO;
  const scale = Math.max(pa.frac.length, pb.frac.length);
  const x = scaled(pa, scale);
  const y = scaled(pb, scale);
  if (x === y) return 0;
  return x < y ? -1 : 1;
}

/** Smaller / larger of two decimal strings (returns the original string). */
export function minDecimal(a: string, b: string): string {
  return compareDecimal(a, b) <= 0 ? a : b;
}

export function maxDecimal(a: string, b: string): string {
  return compareDecimal(a, b) >= 0 ? a : b;
}

/**
 * a - b as a 2-decimal string, rounded up so a top-up never falls short by a
 * fraction of a cent. Returns "0.00" when a <= b.
 */
export function subtractDecimal(a: string, b: string): string {
  if (compareDecimal(a, b) <= 0) return "0.00";
  const pa = parseDecimal(a) ?? ZERO;
  const pb = parseDecimal(b) ?? ZERO;
  const scale = Math.max(2, pa.frac.length, pb.frac.length);
  const diff = scaled(pa, scale) - scaled(pb, scale);
  const divisor = BigInt("1" + "0".repeat(scale - 2));
  let cents = diff / divisor;
  if (diff % divisor !== BigInt(0)) cents += BigInt(1);
  const digits = cents.toString().padStart(3, "0");
  return `${digits.slice(0, -2)}.${digits.slice(-2)}`;
}

/** "5000" -> "5000.00", "5000.5" -> "5000.50". Input must already be valid. */
export function normalizeAmountString(value: string): string {
  const parsed = parseDecimal(value);
  if (!parsed) return value.trim();
  const int = parsed.int.replace(/^0+(?=\d)/, "");
  const frac = parsed.frac.padEnd(2, "0").slice(0, 2);
  return `${int}.${frac}`;
}

/** Display formatting only. Never feed the result back into calculations. */
export function formatMoney(amount: string, currency: string): string {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) return `${currency} ${amount}`;
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
    }).format(numeric);
  } catch {
    return `${currency} ${amount}`;
  }
}
