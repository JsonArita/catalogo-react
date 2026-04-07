import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AddProduct() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !price) {
      alert("Todos los campos son obligatorios");
      return;
    }

    const product = {
      title,
      price
    };

    console.log("Producto creado:", product);

    alert("Producto agregado (demo)");

    setTitle("");
    setPrice("");

    navigate("/");
  };

  return (
    <div className="add-container">

      <form className="add-form" onSubmit={handleSubmit}>

        <h2 className="add-title">Agregar Producto</h2>

        <input
          className="add-input"
          placeholder="Nombre del producto"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="add-input"
          placeholder="Precio"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="add-button" type="submit">
          Guardar
        </button>

      </form>

    </div>
  );
}

export default AddProduct;