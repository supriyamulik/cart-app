/**
 * Calculates the subtotal for a list of cart items.
 * @param {Array<{ price: number, quantity: number }>} items
 * @returns {number}
 */
export function subtotal(items) {
  if (!Array.isArray(items)) {
    throw new TypeError("items must be an array");
  }

  return items.reduce((sum, item) => {
    if (typeof item.price !== "number" || typeof item.quantity !== "number") {
      throw new TypeError("Each item must have numeric price and quantity");
    }
    if (item.price < 0 || item.quantity < 0) {
      throw new RangeError("Price and quantity cannot be negative");
    }
    return sum + item.price * item.quantity;
  }, 0);
}

/**
 * Applies a percentage discount (0-100) to an amount.
 * @param {number} amount
 * @param {number} percentage
 * @returns {number}
 */
export function applyDiscount(amount, percentage) {
  if (typeof amount !== "number" || typeof percentage !== "number") {
    throw new TypeError("Amount and percentage must be numbers");
  }
  if (Number.isNaN(percentage) || percentage < 0 || percentage > 100) {
    throw new RangeError("Discount percentage must be between 0 and 100");
  }

  return amount - (amount * percentage) / 100;
}
