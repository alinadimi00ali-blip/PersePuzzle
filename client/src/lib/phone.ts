export const makePhoneCall = (phoneNumber: string = "09159127816") => {
  window.location.href = `tel:${phoneNumber}`;
};

export const formatPhoneNumber = (phone: string) => {
  // Format Persian phone number for display
  if (phone.startsWith("09")) {
    return phone.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3");
  }
  return phone;
};
