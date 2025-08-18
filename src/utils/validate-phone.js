import { parsePhoneNumberFromString } from "libphonenumber-js";

// Function to validate a phone number
export default function validatePhoneNumber(phoneNumber, defaultCountry) {
  const phoneNumberObj = parsePhoneNumberFromString(
    phoneNumber,
    defaultCountry
  );
  if (phoneNumberObj && phoneNumberObj.isValid()) {
    return {
      isValid: true,
      country: phoneNumberObj.country, // Detected country
      formatted: phoneNumberObj.formatInternational(), // Formatted number
    };
  }
  return { isValid: false, country: null, formatted: null };
}
