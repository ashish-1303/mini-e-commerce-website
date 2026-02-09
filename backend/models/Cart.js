import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
  productId: 
  {
    type: String,
    required: true
  },
  title: String,
  price: Number,
  image: String,
  quantity: 
  {
    type: Number,
    required: true,
    min: 1
  }
});

const cartSchema = new mongoose.Schema(
  {
    items: [cartItemSchema],
    totalAmount: 
    {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Cart", cartSchema);
