import Cart from "../models/Cart.js";
import Order from "../models/Order.js";

export const placeOrder = async (req, res, next) => 
{
  try 
  {
    const cart = await Cart.findOne();

    if (!cart || cart.items.length === 0) 
    {
      return res.status(400).json({ message: "Cart is empty!" });
    }

    const order = new Order({
      items: cart.items,
      totalAmount: cart.totalAmount
    });

    await order.save();

    await Cart.deleteMany(); 

    res.json({ message: "Order Placed Successfully!" });
  } 
  catch (error) 
  {
    next(error);
  }
};
