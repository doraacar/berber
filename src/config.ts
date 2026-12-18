export const CONTACT = {
  phoneDisplay: '+90 500 000 00 00',
  phoneHref: 'tel:+905000000000',
  whatsappNumber: '905000000000',
  whatsappMessage:
    'Merhaba Abdulkadir Bey, mobil berber randevusu hakkında bilgi almak istiyorum.',
  whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
};
