import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import Loader from "../components/Loader";
import { AuthContext } from "../context/AuthContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    if (!user) return alert("Please login first");

    try {
      if (isFav) {
        await API.delete(`/products/${id}/favorite`);
        setIsFav(false);
      } else {
        await API.post(`/products/${id}/favorite`);
        setIsFav(true);
      }
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) return <Loader />;

  if (!product) return <p className="text-center mt-10">Product not found</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden md:flex">
        <img
          src={product.image}
          alt={product.title}
          className="md:w-1/2 h-96 object-cover"
        />

        <div className="p-6 flex-1">
          <h2 className="text-3xl font-bold mb-4">{product.title}</h2>

          <p className="text-gray-600 mb-4">{product.description}</p>

          <p className="text-2xl font-semibold text-blue-600 mb-6">
            ₹{product.price}
          </p>

          <button
            onClick={toggleFavorite}
            className={`px-6 py-3 rounded-xl text-white transition transform hover:scale-105 ${
              isFav
                ? "bg-red-500 hover:bg-red-600"
                : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {isFav ? "❤️ Remove Favorite" : "🤍 Add to Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
