import axios from "axios";

export const getProducts = async (req, res, next) => 
{
  try 
  {
    const response = await axios.get("https://fakestoreapi.com/products");
    res.status(200).json(response.data);
  } 
  catch (error) 
  {
    next(error);
  }
};
