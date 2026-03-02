import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "./data/products";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  function Navbar() {
    return (
      <nav className="navbar">
        <Link to="/">💻 Shop Router</Link>
        <Link to="/cart" className="cart-link">
          🛒 Panier ({cart.reduce((total, item) => total + item.quantity, 0)})
        </Link>
      </nav>
    );
  }

  function Home() {
    return (
      <>
        <Navbar />
        <h2 style={{ textAlign: "center" }}>Nos Ordinateurs</h2>
        <div className="products-container">
          {products.map((p) => (
            <div className="product-card" key={p.id}>
              <Link to={`/product/${p.id}`}>
                <img src={p.image} alt={p.name} />
              </Link>
              <h4>{p.name}</h4>
              <p>{p.price} MAD</p>
              <div className="card-actions">
                <Link to={`/product/${p.id}`} className="btn">Détails</Link>
                <button onClick={() => addToCart(p)} className="btn btn-add">Ajouter au panier</button>
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  function ProductDetails() {
    const { id } = useParams();
    const product = products.find((p) => p.id == id); // eslint-disable-line eqeqeq

    if (!product) {
      return (
        <>
          <Navbar />
          <div className="error-page">
            <h2>Produit introuvable</h2>
            <Link to="/">Retour à l'accueil</Link>
          </div>
        </>
      );
    }

    return (
      <>
        <Navbar />
        <div className="product-details">
          <img src={product.image} alt={product.name} />
          <div>
            <h2>{product.name}</h2>
            <h3 style={{ color: "blue" }}>{product.price} MAD</h3>
            <p>{product.description}</p>
            <div className="details-actions">
              <Link to="/" className="btn">Retour</Link>
              <button onClick={() => addToCart(product)} className="btn btn-add">Ajouter au panier</button>
            </div>
          </div>
        </div>
      </>
    );
  }

  function Cart() {
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
      <>
        <Navbar />
        <div className="cart-page">
          <h2>Votre Panier</h2>
          {cart.length === 0 ? (
            <p>Le panier est vide.</p>
          ) : (
            <>
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Produit</th>
                    <th>Prix</th>
                    <th>Quantité</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.price} MAD</td>
                      <td>{item.quantity}</td>
                      <td>{item.price * item.quantity} MAD</td>
                      <td>
                        <button onClick={() => removeFromCart(item.id)} className="btn btn-danger">Supprimer</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="cart-summary">
                <h3>Total: {total} MAD</h3>
                <Link to="/checkout" className="btn btn-checkout">Passer la commande</Link>
              </div>
            </>
          )}
        </div>
      </>
    );
  }

  function Checkout() {
    const navigate = useNavigate();
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handleSubmit = (e) => {
      e.preventDefault();
      alert(`Commande validée avec succès !\nMontant total payé : ${total} MAD`);
      clearCart();
      navigate("/");
    };

    if (cart.length === 0) {
      return (
        <>
          <Navbar />
          <div className="error-page">
            <h2>Votre panier est vide</h2>
            <Link to="/">Retourner à la boutique</Link>
          </div>
        </>
      );
    }

    return (
      <>
        <Navbar />
        <div className="checkout-page">
          <h2>Passer la commande</h2>
          <div className="checkout-summary">
            <h3>Total à payer : {total} MAD</h3>
            <p>Articles : {cart.reduce((acc, item) => acc + item.quantity, 0)}</p>
          </div>
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
              <label>Nom Complet</label>
              <input type="text" required placeholder="Ex: Jean Dupont" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" required placeholder="jean.dupont@email.com" />
            </div>
            <div className="form-group">
              <label>Adresse de livraison</label>
              <textarea required placeholder="Votre adresse complète..."></textarea>
            </div>
            <div className="form-group">
              <label>Numéro de téléphone</label>
              <input type="tel" required placeholder="06..." />
            </div>
            <button type="submit" className="btn btn-submit">Valider et Payer</button>
          </form>
        </div>
      </>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route
          path="*"
          element={
            <>
              <Navbar />
              <div className="error-page">
                <h2>Page non trouvée</h2>
                <Link to="/">Retour à l'accueil</Link>
              </div>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
