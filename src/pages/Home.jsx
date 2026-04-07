import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";

function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then(res => {
      setProducts(res.data);
      setLoading(false);
    });
  }, []);

  
  if (loading) return <Loader />;

  return (
    <div className="home">

      <h1 className="title">Productos</h1>

      <div className="grid">

        {products.map(product => (
          <div key={product.id} className="card">

            <img src={product.image} className="card-img" />

            <h3 className="card-title">{product.title}</h3>

            <p className="card-price">L {product.price}</p>

            <Link className="card-button" to={`/product/${product.id}`}>
              Ver detalle
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Home;