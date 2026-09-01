// Test data helper for quick checkout testing
import type { PaymentFormData } from "@/types/payment";

export const TEST_CARDS = {
  SUCCESS: { number: "4242424242424242", expiry: "12/25", cvv: "123" },
  DECLINE: { number: "4000000000000002", expiry: "12/25", cvv: "123" },
};

export const TEST_BANK_ACCOUNT = {
  accountNumber: "1234567890",
  routingNumber: "021000021",
  accountHolder: "Test Account",
};

export const TEST_CRYPTO_ADDRESSES = {
  USDT: "0x742d35Cc6634C0532925a3b844Bc9e7595f42e1F",
  USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
  ETH: "0x1234567890123456789012345678901234567890",
  BTC: "1A1z7agoat5NUucvwZ6t2JwLSVnzQ5tNsK",
};

export const TEST_MOBILE_NUMBERS = {
  NG: "+2348012345678",
  GH: "+233201234567",
  KE: "+254712345678",
  TZ: "+255653123456",
};

/**
 * Generate test form data for card payments
 * @param cardType - "success" or "decline"
 */
export function getTestCardData(
  cardType: "success" | "decline" = "success"
): PaymentFormData {
  const card = cardType === "success" ? TEST_CARDS.SUCCESS : TEST_CARDS.DECLINE;
  return {
    cardNumber: card.number,
    cardExpiry: card.expiry,
    cardCVV: card.cvv,
    cardholderName: "Test Cardholder",
    billingZip: "12345",
    cardConfirmed: true,  // ✅ ADDED THIS
  };
}

/**
 * Generate test form data for bank transfers
 */
export function getTestBankData(): PaymentFormData {
  return {
    accountNumber: TEST_BANK_ACCOUNT.accountNumber,
    routingNumber: TEST_BANK_ACCOUNT.routingNumber,
    accountHolder: TEST_BANK_ACCOUNT.accountHolder,
    bankConfirmed: true,  // ✅ ALREADY HAS THIS
  };
}

/**
 * Generate test form data for crypto
 * @param cryptoType - USDT, USDC, ETH, or BTC
 */
export function getTestCryptoData(
  cryptoType: "USDT" | "USDC" | "ETH" | "BTC" = "USDT"
): PaymentFormData {
  return {
    cryptoType,
    walletAddress: TEST_CRYPTO_ADDRESSES[cryptoType],
    confirmCryptoWarning: true,  // ✅ ALREADY HAS THIS
  };
}

/**
 * Generate test form data for mobile money
 * @param country - NG, GH, KE, TZ, UG, or RW
 */
export function getTestMobileData(
  country: "NG" | "GH" | "KE" | "TZ" | "UG" | "RW" = "NG"
): PaymentFormData {
  const number = TEST_MOBILE_NUMBERS[country as keyof typeof TEST_MOBILE_NUMBERS] || TEST_MOBILE_NUMBERS.NG;
  return {
    mobileProvider: country === "NG" ? "MTN" : country === "GH" ? "MTN" : "Safaricom",
    mobilePhone: number,
    mobileConfirmed: true,  // ✅ ADDED THIS
  };
}
