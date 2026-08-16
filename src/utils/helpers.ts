import { EnquiryItem } from '../types';

/**
 * Formats a number to Indian Rupee currency format (e.g. ₹1,899)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Cleans phone string to numeric format for WhatsApp wa.me links
 */
export function cleanPhoneNumber(phone: string): string {
  const digitsOnly = phone.replace(/\D/g, '');
  // If it doesn't start with 91 and is 10 digits, prepend 91 (India)
  if (digitsOnly.length === 10) {
    return `91${digitsOnly}`;
  }
  return digitsOnly || '919822012345';
}

/**
 * Creates single-product WhatsApp enquiry link with clean encoded prefilled text
 */
export function getWhatsAppEnquiryUrl(
  phone: string,
  productName: string,
  price?: number,
  variant?: string,
  productId?: string
): string {
  const cleanPhone = cleanPhoneNumber(phone);
  const priceText = price ? ` (Price: ${formatCurrency(price)})` : '';
  const variantText = variant ? ` in "${variant}" color` : '';
  const codeText = productId ? ` [Ref: ${productId}]` : '';

  const message = `Hi J P Style Mantra, I'm interested in ${productName}${codeText}${variantText}${priceText}. Please share the latest price, availability, and real store photos.`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Creates multi-item WhatsApp enquiry list link
 */
export function getMultiItemWhatsAppUrl(
  phone: string,
  items: EnquiryItem[],
  customNote?: string
): string {
  const cleanPhone = cleanPhoneNumber(phone);

  let message = `Hi J P Style Mantra, I checked your website collection and I am interested in visiting your Dehu Road store for the following items:\n\n`;

  let totalEstimate = 0;
  items.forEach((item, index) => {
    const variantStr = item.selectedVariant ? ` (${item.selectedVariant.name})` : '';
    const itemTotal = item.product.price * item.quantity;
    totalEstimate += itemTotal;
    message += `${index + 1}. *${item.product.name}*${variantStr} - Qty: ${item.quantity} [${formatCurrency(item.product.price)} each]\n`;
  });

  message += `\n*Total Estimated:* ${formatCurrency(totalEstimate)}`;
  if (customNote) {
    message += `\n*Note:* ${customNote}`;
  }
  message += `\n\nPlease let me know if these are currently in stock at the Dehu Road store so I can visit or order. Thank you!`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * General store visit or inquiry WhatsApp link
 */
export function getGeneralWhatsAppUrl(phone: string, topic?: string): string {
  const cleanPhone = cleanPhoneNumber(phone);
  let message = `Hi J P Style Mantra, I would like to enquire about your watches and sunglasses collection at Dehu Road.`;
  if (topic === 'visit') {
    message = `Hi J P Style Mantra, I want to visit your store at Dehu Road. What are your store hours today and exact location?`;
  } else if (topic === 'custom') {
    message = `Hi J P Style Mantra, I am looking for a specific style of watch / sunglasses. Can you help me find it?`;
  }

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
