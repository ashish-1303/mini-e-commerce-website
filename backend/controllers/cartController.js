import Cart from "../models/Cart.js";


export const addToCart = async (req, res, next) => 
{
  try 
  {
    const { productId, title, price, image, quantity } = req.body;

    let cart = await Cart.findOne();

    if (!cart) 
    {
      cart = new Cart({ items: [], totalAmount: 0 });
    }

    const existingItem = cart.items.find((item) => item.productId === productId);

    if (existingItem) 
    {
      existingItem.quantity += quantity;
    } 
    else 
    {
      cart.items.push({ productId, title, price, image, quantity });
    }

    cart.totalAmount = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    await cart.save();

    res.status(200).json(cart);
  }
  catch (error) 
  {
    next(error);
  }
};


export const getCartItem = async (req, res, next) => 
{
  try 
  {
    const cart = await Cart.findOne();
    res.json(cart || { items: [], totalAmount: 0 });
  } 
  catch (error) 
  {
    next(error);
  }
};


export const removeFromCart = async (req, res, next) => 
{
  try 
  {
    const { productId } = req.params;

    const cart = await Cart.findOne();
    cart.items = cart.items.filter(
      (item) => item.productId !== productId
    );

    cart.totalAmount = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    await cart.save();
    res.json(cart);
  } 
  catch (error) 
  {
    next(error);
  }
};
