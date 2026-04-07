import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduct } from "../services/api";

function ProductDetail() {

  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct(id).then(res => {
      setProduct(res.data);
    });
  }, [id]);

  if (!product) return <p style={{textAlign:"center"}}>Cargando producto...</p>;

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <img src={product.image} style={styles.image} />

        <div style={styles.info}>
          <h4>{product.title}</h4>

          <p style={styles.description}>
            {product.description}
          </p>

          <h2 style={styles.price}>
            L {product.price}
          </h2>

          <Link to="/" style={styles.button}>
            Volver
          </Link>

        </div>

      </div>

    </div>
  );
}
const styles = {

  container:{
    display:"flex",
    justifyContent:"center",
    padding:"40px"
  },

  card:{
    display:"flex",
    gap:"40px",
    maxWidth:"900px",
    border:"1px solid #ddd",
    borderRadius:"10px",
    padding:"20px"
  },

  image:{
    width:"250px",
    objectFit:"contain"
  },

  info:{
    display:"flex",
    flexDirection:"column",
    justifyContent:"center"
  },

  description:{
    marginTop:"10px"
  },

  price:{
    marginTop:"20px",
    color:"#00bfff"
  },

  button:{
    marginTop:"20px",
    textDecoration:"none",
    background:"#1e1e1e",
    color:"white",
    padding:"10px 20px",
    borderRadius:"5px",
    width:"120px",
    textAlign:"center"
  }

};

export default ProductDetail;