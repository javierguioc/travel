import { useItineraryStore } from '../store/store';

const pesos = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 0 });
const quotedAmount = /\b(CLP|COP|USD)\s*\$?\s*(\d+(?:\.\d{3})*(?:,\d+)?)(?:\s*([–—-])\s*\$\s*(\d+(?:\.\d{3})*(?:,\d+)?))?/g;

function parseAmount(value) {
  return Number(value.replaceAll('.', '').replace(',', '.'));
}

export function useTripMoney() {
  const currency = useItineraryStore((state) => state.displayCurrency);
  const isChile = useItineraryStore((state) => state.currentTrip === 'chile');
  const clpRate = useItineraryStore((state) => state.itineraryData?.tripLogistics?.budget?.fxClpToCop || 3.38);
  const usdRate = useItineraryStore((state) => state.exchangeRate);

  function formatMoney(amount, source = 'COP') {
    let value = amount;
    if (source !== currency) {
      const inCop = source === 'CLP' ? amount * clpRate : source === 'USD' ? amount * usdRate : amount;
      value = currency === 'CLP' ? inCop / clpRate : inCop;
    }
    return currency + ' $' + pesos.format(value);
  }

  function formatPriceText(value) {
    if (!isChile || !value) return value;
    return value.replace(quotedAmount, (original, source, amount, dash, end) => {
      const price = formatMoney(parseAmount(amount), source);
      if (source === 'USD') return original + ' (≈ ' + price + ')';
      return end ? price + dash + formatMoney(parseAmount(end), source) : price;
    });
  }

  return { currency, clpRate, isChile, formatMoney, formatPriceText };
}
