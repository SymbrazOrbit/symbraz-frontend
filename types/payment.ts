export type PaymentMethod = "card" | "bank" | "crypto" | "mobile";
export type PaymentStatus = "pending" | "processing" | "success" | "failed";
export type EscrowStatus = "pending_release" | "released" | "refunded";

export interface PaymentFormData {
  // Card fields
  cardNumber?: string;
  cardExpiry?: string;
  cardCVV?: string;
  cardholderName?: string;
  cardConfirmed?: boolean;
  billingZip?: string;

  // Bank fields
  bankConfirmed?: boolean;
  accountNumber?: string;
  routingNumber?: string;
  accountHolder?: string;

  // Crypto fields
  cryptoType?: string;
  walletAddress?: string;
  confirmCryptoWarning?: boolean;

  // Mobile money fields
  mobileProvider?: string;
  mobilePhone?: string;
  mobileConfirmed?: boolean;
}

export interface PaymentResponse {
  success: boolean;
  statusCode: number;
  data: {
    paymentId: string;
    bookingId: string;
    amount: number;
    paymentMethod: PaymentMethod;
    status: PaymentStatus;
    escrowStatus: EscrowStatus;
    message: string;
  };
  meta: {
    timestamp: string;
  };
}

export interface CheckoutState {
  paymentMethod: PaymentMethod;
  formData: PaymentFormData;
  isProcessing: boolean;
  isComplete: boolean;
  error: string | null;
  paymentResponse: PaymentResponse["data"] | null;
}

export interface BookingDetails {
  bookingId: string;
  tutorId: string;
  date: string;
  time: string;
  duration: number;
  tutorName: string;
  tutorHeadline: string;
  hourlyRate: number;
  totalCost: number;
  createdAt: string;
  expiresAt: string;
}
