import mongoose from "mongoose";

//
// Order Item sub-schema
//
const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    name: {
      type: String,
      required: true
    },

    image: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: 1
    }
  },
  { _id: false }
);

//
// Shipping Address sub-schema
//
const shippingAddressSchema = new mongoose.Schema(
  {
    fullName: String,
    phone: String,
    addressLine: String,
    city: String,
    state: String,
    pincode: String,
    country: {
      type: String,
      default: "India"
    }
  },
  { _id: false }
);

//
// Main Order schema
//
const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    items: {
      type: [orderItemSchema],
      required: true
    },

    shippingAddress: {
      type: shippingAddressSchema,
      required: true
    },

    paymentMethod: {
      type: String,
      enum: ["COD", "ONLINE"],
      required: true
    },

    paymentResult: {
      paymentId: String,
      orderId: String,
      signature: String,
      status: String
    },

    itemsPrice: {
      type: Number,
      required: true
    },

    shippingPrice: {
      type: Number,
      default: 0
    },

    taxPrice: {
      type: Number,
      default: 0
    },

    totalPrice: {
      type: Number,
      required: true
    },

    orderStatus: {
      type: String,
      enum: ["PLACED", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"],
      default: "PLACED"
    },

    isPaid: {
      type: Boolean,
      default: false
    },

    paidAt: Date,

    deliveredAt: Date
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Order", orderSchema);
