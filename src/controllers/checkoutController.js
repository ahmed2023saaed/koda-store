
import Cart from "../models/Cart.js"; // Adjust if your Cart model has a different path/name.
import Order from "../models/Order.js";

const TAX_RATE = 0.14;
const SHIPPING_COST = 0;
const CURRENCY = "EGP";

const getUserId = (req) => req.user?._id || req.user?.id;

const getProductPrice = (product) => {
  // Adjust this if your product model uses another field (e.g. salePrice).
  const price = Number(product?.salePrice ?? product?.price);
  return Number.isFinite(price) && price >= 0 ? price : null;
};

const getProductImage = (product) => {
  if (typeof product?.image === "string") return product.image;
  if (Array.isArray(product?.images)) {
    const first = product.images[0];
    return typeof first === "string" ? first : first?.url || "";
  }
  return "";
};

const roundMoney = (value) => Math.round((value + Number.EPSILON) * 100) / 100;

const buildCartTotals = (cart) => {
  const items = (cart?.items || [])
    .filter((item) => item.product && Number(item.quantity) > 0)
    .map((item) => {
      const product = item.product;
      const unitPrice = getProductPrice(product);
      if (unitPrice === null) {
        throw new Error(`Product "${product?.name || "unknown"}" has an invalid price.`);
      }
      const quantity = Math.floor(Number(item.quantity));
      const lineTotal = roundMoney(unitPrice * quantity);
      return {
        product: {
          _id: product._id,
          name: product.name,
          price: unitPrice,
          image: getProductImage(product),
        },
        quantity,
        lineTotal,
      };
    });

  const subtotal = roundMoney(items.reduce((sum, item) => sum + item.lineTotal, 0));
  const tax = roundMoney(subtotal * TAX_RATE);
  return {
    items,
    subtotal,
    shippingCost: SHIPPING_COST,
    taxRate: TAX_RATE,
    tax,
    total: roundMoney(subtotal + SHIPPING_COST + tax),
    currency: CURRENCY,
  };
};

export const getCheckoutSummary = async (req, res, next) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ success: false, message: "Please sign in to checkout." });

    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart) {
      return res.json({
        success: true, items: [], subtotal: 0, shippingCost: 0,
        taxRate: TAX_RATE, tax: 0, total: 0, currency: CURRENCY,
      });
    }

    const summary = buildCartTotals(cart);
    return res.json({ success: true, ...summary });
  } catch (error) {
    next(error);
  }
};

export const placeCheckoutOrder = async (req, res, next) => {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ success: false, message: "Please sign in to checkout." });

    const { shippingAddress, paymentMethod, notes = "" } = req.body || {};
    const requiredFields = ["fullName", "phone", "country", "city", "address"];
    const missing = requiredFields.filter((field) => !String(shippingAddress?.[field] || "").trim());

    if (missing.length) {
      return res.status(400).json({
        success: false,
        message: `Please complete: ${missing.join(", ")}.`,
      });
    }

    if (paymentMethod !== "cash_on_delivery") {
      return res.status(400).json({ success: false, message: "Please select a supported payment method." });
    }

    if (typeof notes !== "string" || notes.length > 1000) {
      return res.status(400).json({ success: false, message: "Order notes must be 1000 characters or fewer." });
    }

    let createdOrder;
    await session.withTransaction(async () => {
      const cart = await Cart.findOne({ user: userId }).populate("items.product");

      if (!cart || !cart.items?.length) {
        const error = new Error("Your cart is empty.");
        error.statusCode = 400;
        throw error;
      }

      const summary = buildCartTotals(cart);
      if (!summary.items.length) {
        const error = new Error("Your cart does not contain any available products.");
        error.statusCode = 400;
        throw error;
      }

      const orderItems = summary.items.map((item) => ({
        product: item.product._id,
        name: item.product.name,
        image: item.product.image,
        unitPrice: item.product.price,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
      }));

      const order = await Order.create({
        user: userId,
        items: orderItems,
        shippingAddress: {
          fullName: shippingAddress.fullName.trim(),
          phone: shippingAddress.phone.trim(),
          country: shippingAddress.country.trim(),
          city: shippingAddress.city.trim(),
          address: shippingAddress.address.trim(),
          postalCode: String(shippingAddress.postalCode || "").trim(),
        },
        paymentMethod,
        paymentStatus: "pending",
        status: "pending",
        subtotal: summary.subtotal,
        shippingCost: summary.shippingCost,
        taxRate: summary.taxRate,
        tax: summary.tax,
        total: summary.total,
        currency: summary.currency,
        notes: notes.trim(),
      });

      cart.items = [];
      await cart.save();
      createdOrder = order;
    });

    return res.status(201).json({
      success: true,
      message: "Your order has been placed successfully.",
      order: {
        _id: createdOrder._id,
        status: createdOrder.status,
        total: createdOrder.total,
        currency: createdOrder.currency,
      },
    });
  } catch (error) {
    if (error.statusCode) return res.status(error.statusCode).json({ success: false, message: error.message });
    next(error);
  }
};
