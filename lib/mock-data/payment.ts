import type {
  PaymentFormData,
  PaymentResponse,
  BookingDetails,
  PaymentMethod,
} from "@/types/payment";
import { MOCK_TUTORS } from "@/lib/mock-data/tutors";

// Luhn algorithm for card validation
export function validateCardNumber(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, "");

  if (digits.length < 13 || digits.length > 19) {
    return false;
  }

  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);

    if (isEven) {
      digit *= 2;

      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

// Validate card expiry
export function validateCardExpiry(expiry: string): boolean {
  const [month, year] = expiry.split("/");
  const now = new Date();

  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;

  const expiryMonth = parseInt(month, 10);
  const expiryYear = parseInt(year, 10);

  if (Number.isNaN(expiryMonth) || Number.isNaN(expiryYear)) {
    return false;
  }

  if (expiryMonth < 1 || expiryMonth > 12) {
    return false;
  }

  if (expiryYear < currentYear) {
    return false;
  }

  if (expiryYear === currentYear && expiryMonth < currentMonth) {
    return false;
  }

  return true;
}

// Validate CVV
export function validateCVV(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv);
}

// Format card number (add spaces)
export function formatCardNumber(cardNumber: string): string {
  return cardNumber
    .replace(/\s/g, "")
    .replace(/(\d{4})/g, "$1 ")
    .trim();
}

// Get card type from number
export function getCardType(cardNumber: string): string {
  const number = cardNumber.replace(/\D/g, "");

  if (/^4/.test(number)) {
    return "Visa";
  }

  if (/^5[1-5]/.test(number)) {
    return "Mastercard";
  }

  if (/^3[47]/.test(number)) {
    return "Amex";
  }

  if (/^6(?:011|5)/.test(number)) {
    return "Discover";
  }

  return "Unknown";
}

// Parse booking ID format: "tutorId-date-time"
export function parseBookingId(bookingId: string): {
  tutorId: string;
  date: string;
  time: string;
} {
  const parts = bookingId.split("-");

  if (parts.length < 3) {
    throw new Error("Invalid booking ID format");
  }

  const tutorId = parts[0];
  const date = `${parts[1]}-${parts[2]}-${parts[3]}`;
  const time = `${parts[4]}:${parts[5]}`;

  return {
    tutorId,
    date,
    time,
  };
}

// Mock: Get booking details from booking ID
export function getMockBookingDetails(
  bookingId: string
): BookingDetails {
  try {
    const { tutorId, date, time } = parseBookingId(bookingId);
    const tutor = MOCK_TUTORS[tutorId];

    if (!tutor) {
      throw new Error("Tutor not found");
    }

    // Assume booking is for 60 minutes (default)
    const duration = 60;

    const totalCost =
      Math.round((tutor.hourlyRate / 60) * duration * 100) / 100;

    return {
      bookingId,
      tutorId,
      date,
      time,
      duration,
      tutorName: tutor.displayName,
      tutorHeadline: tutor.headline,
      hourlyRate: tutor.hourlyRate,
      totalCost,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(
        Date.now() + 2 * 60 * 60 * 1000
      ).toISOString(),
    };
  } catch {
    throw new Error("Invalid booking ID");
  }
}

// Mock: Process payment with escrow
export async function processPaymentWithEscrow(
  bookingDetails: BookingDetails,
  formData: PaymentFormData,
  paymentMethod: PaymentMethod = "card"
): Promise<PaymentResponse> {
  return new Promise((resolve) => {
    // Simulate network delay (2-3 seconds)
    const delay = 2000 + Math.random() * 1000;

    setTimeout(() => {
      // Test cards:
      // 4242 4242 4242 4242 - always succeeds
      // 4000 0000 0000 0002 - always fails
      const testFailCard = "4000000000000002";

      const cardNumber =
        formData.cardNumber?.replace(/\s/g, "") || "";

      const isSuccess =
        cardNumber !== testFailCard && Math.random() > 0.1;

      if (!isSuccess) {
        resolve({
          success: false,
          statusCode: 402,
          data: {
            paymentId: `pay_${Date.now()}`,
            bookingId: bookingDetails.bookingId,
            amount: bookingDetails.totalCost,
            paymentMethod,
            status: "failed",
            escrowStatus: "refunded",
            message:
              "Payment declined. Please try again or use a different payment method.",
          },
          meta: {
            timestamp: new Date().toISOString(),
          },
        });

        return;
      }

      resolve({
        success: true,
        statusCode: 200,
        data: {
          paymentId: `pay_${Date.now()}`,
          bookingId: bookingDetails.bookingId,
          amount: bookingDetails.totalCost,
          paymentMethod,
          status: "success",
          escrowStatus: "pending_release",
          message: `Payment of $${bookingDetails.totalCost.toFixed(
            2
          )} held securely in escrow. Session confirmation from the tutor will release the payment.`,
        },
        meta: {
          timestamp: new Date().toISOString(),
        },
      });
    }, delay);
  });
}

// Get mobile money providers by country
export function getMobileMoneyProviders(
  country: string
): string[] {
  const providers: Record<string, string[]> = {
    NG: ["MTN", "Airtel", "9Mobile", "Glo"],
    GH: ["MTN", "Vodafone", "AirtelTigo"],
    KE: ["Safaricom", "Airtel", "Equity"],
    TZ: ["Vodacom", "Airtel", "Tigo"],
    UG: ["MTN", "Airtel"],
    RW: ["MTN", "Airtel"],
  };

  return providers[country] || [];
}


