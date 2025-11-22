export function formatDate(date: Date, format: string): string {
    const options: Intl.DateTimeFormatOptions = {};
    
    if (format.includes('year')) options.year = 'numeric';
    if (format.includes('month')) options.month = 'long';
    if (format.includes('day')) options.day = 'numeric';

    return new Intl.DateTimeFormat('en-US', options).format(date);
}

export function generateRandomString(length: number): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}

export function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Helper to parse numeric value from Amazon price strings like "₹ 1,234.00"
export function parsePrice(priceText: string | null): number | null {
  if (!priceText) return null;
  const digits = priceText.replace(/[^\d.,]/g, '').replace(/,/g, '');
  const parsed = parseFloat(digits);
  return Number.isFinite(parsed) ? parsed : null;
}