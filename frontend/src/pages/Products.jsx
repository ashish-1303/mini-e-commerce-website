import { useEffect, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { fetchProducts } from "../services/productService";


export const Products = () => 
{
  const [products, setProducts] = useState([]);

  useEffect(() => 
  {
    fetchProducts()
      .then(setProducts)
      .catch(console.error);
  }, []);

  return (
    <div className="grid">

      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}

    </div>
  );
};

