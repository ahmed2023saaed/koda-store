
// export const calculateCartTotals = (cart, items) => {
//   const subtotal = items.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   )

//   const coupon = cart.coupon
//   let discountAmount = cart.discountAmount || 0

//   if (coupon && typeof coupon === 'object') {
//     if (coupon.discountType === 'percentage') {
//       discountAmount = subtotal * (coupon.discountValue / 100)
//     } else if (coupon.discountType === 'fixed') {
//       discountAmount = Math.min(coupon.discountValue, subtotal)
//     }
//   }

//   return {
//     ...cart,
//     items,
//     itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
//     subtotal,
//     discountAmount,
//     total: Math.max(subtotal - discountAmount, 0),
//   }
// }

export const calculateCartTotals = (cart, items) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const coupon = cart.coupon
  let discountAmount = 0

  if (coupon && typeof coupon === 'object') {
    if (coupon.discountType === 'percentage') {
      discountAmount = subtotal * (coupon.discountValue / 100)
    } else if (coupon.discountType === 'fixed') {
      discountAmount = Math.min(coupon.discountValue, subtotal)
    }
  } else if (typeof coupon === 'string') {
    const percentageCoupons = {
      SAVE10: 10,
      SAVE20: 20,
      SAVE50: 50,
      SAVE80: 80,
    }

    const fixedCoupons = {
      OFF50: 50,
    }

    const code = coupon.toUpperCase()

    if (percentageCoupons[code] !== undefined) {
      discountAmount = subtotal * (percentageCoupons[code] / 100)
    } else if (fixedCoupons[code] !== undefined) {
      discountAmount = Math.min(fixedCoupons[code], subtotal)
    }
  }

  return {
    ...cart,
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    discountAmount,
    total: Math.max(subtotal - discountAmount, 0),
  }
}
