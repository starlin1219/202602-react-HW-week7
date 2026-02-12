import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";
import { getAllProducts } from "../../store/slices/productSlice";
import { toast } from "../../utils/swal";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

export default function Products() {
  const dispatch = useDispatch();
  const addingByProductId = useSelector(
    (state) => state.cart.addingByProductId,
  );
  const products = useSelector((state) => state.product.list.data);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getAllProducts());
  }, [dispatch]);

  const handleView = async (id) => {
    navigate(`/product/${id}`);
  };

  const handleAddCart = async ({ productId, qty }) => {
    try {
      await dispatch(addToCart({ productId, qty }));
      toast.success("成功加入購物車");
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("加入購物車失敗");
    }
  };

  return (
    <>
      <div className="container py-5">
        <h1 className="text-center mb-4">產品列表</h1>
        <div className="row">
          {products.map((product) => (
            <div key={product.id} className="col-md-6 col-lg-4 mb-3">
              <div className="card h-100">
                <div className="p-3">
                  <img
                    src={product.imageUrl}
                    className="rounded object-fit-cover w-100"
                    style={{ height: "350px" }}
                    alt={product.title}
                  />
                </div>
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.title}</h5>
                  <p className="card-text">{product.description}</p>
                  <p className="card-text mb-4">
                    價格：NT${product.price} / {product.unit}
                  </p>
                  <div className="mt-auto d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-primary w-50"
                      onClick={() => handleView(product.id)}
                    >
                      查看更多
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary w-50"
                      onClick={() =>
                        handleAddCart({ productId: product.id, qty: 1 })
                      }
                      disabled={!!addingByProductId[product.id]}
                    >
                      {addingByProductId[product.id]
                        ? "加入中..."
                        : "加入購物車"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
