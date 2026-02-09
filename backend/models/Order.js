import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    items: 
    {
      type: Array,
      required: true
    },
    totalAmount: 
    {
      type: Number,
      required: true
    },
    status: 
    {
      type: String,
      default: "Placed"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
