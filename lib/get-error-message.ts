import axios from "axios";

export function getRegisterErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "We couldn't reach the server. Check your connection and try again.";
    }

    switch (error.response.status) {
      case 400:
        return "Please check the highlighted fields and try again.";
      case 409:
        return "An account with this email or phone number already exists.";
      case 429:
        return "Too many attempts. Please wait a moment and try again.";
      default:
        return "Something went wrong on our end. Please try again shortly.";
    }
  }

  return "Something went wrong. Please try again.";
}
