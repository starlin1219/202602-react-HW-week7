import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import axios from "axios";
// import { Toast } from "bootstrap";
import {
  clearCart,
  deleteCartItem,
  getCart,
  updateCartItem,
} from "../../store/slices/cartSlice";
import { currency } from "../../utils/filter";
import { toast } from "../../utils/swal";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

export default function Cart() {
  const cart = useSelector((state) => state.cart.cartData);
  const updatingByCartId = useSelector((state) => state.cart.updatingByCartId);
  const dispatch = useDispatch();
  // const toastRef = useRef(null);
  // const toastInstanceRef = useRef(null);

  useEffect(() => {
    dispatch(getCart());
  }, [dispatch]);

  // useEffect(() => {
  //   const toastInstance = new Toast(toastRef.current, {
  //     delay: 3000,
  //   });
  //   toastInstanceRef.current = toastInstance;

  //   return () => {
  //     toastInstance.dispose();
  //     toastInstanceRef.current = null;
  //   };
  // }, []);

  const handleUpdateCart = async (e, cartId, productId) => {
    const value = Number(e.target.value);
    const safeQty = value < 1 ? 1 : value;
    e.target.value = safeQty;

    const action = await dispatch(
      updateCartItem({ cartId, productId, qty: safeQty }),
    );

    if (updateCartItem.rejected.match(action)) {
      alert(action.payload || action.error.message);
    }
  };

  // const showToast = () => {
  //   toastInstanceRef.current.show();
  // };

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({
    mode: "onChange",
  });

  const handleOrderSubmit = async (formData) => {
    if (cart?.carts.length === 0) {
      toast.warning("購物車還沒有商品唷~");
      return;
    }

    const { message, ...user } = formData;
    const data = {
      data: { user, message },
    };

    try {
      await axios.post(`${API_BASE}/api/${API_PATH}/order`, data);

      reset();
      await dispatch(getCart());
      toast.success("訂單已成功送出");
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      toast.error("訂單送出失敗，請稍後再試");
      // alert(err.response?.data?.message);
    }
  };
  const onSubmit = handleSubmit(handleOrderSubmit);

  return (
    <>
      <div className="container py-5">
        <h1 className="text-center mb-4">購物車列表</h1>
        <div className="text-end mb-3">
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={() => dispatch(clearCart())}
            disabled={!cart?.carts?.length}
          >
            清空購物車
          </button>
        </div>
        <table className="table mb-5">
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">品名</th>
              <th scope="col">單價</th>
              <th scope="col">數量/單位</th>
              <th scope="col" className="text-end">
                小計
              </th>
            </tr>
          </thead>
          <tbody>
            {!cart?.carts?.length ? (
              <tr>
                <td colSpan="5" className="p-3 text-center">
                  購物車目前還沒有商品
                </td>
              </tr>
            ) : (
              <>
                {cart?.carts?.map((cartItem) => (
                  <tr key={cartItem.id}>
                    <td>
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={() =>
                          dispatch(deleteCartItem({ cartId: cartItem.id }))
                        }
                        disabled={!!updatingByCartId[cartItem.id]}
                      >
                        刪除
                      </button>
                    </td>
                    <th scope="row">{cartItem.product.title}</th>
                    <th scope="row">{cartItem.product.price}</th>
                    <td>
                      <div className="input-group input-group-sm mb-3">
                        <input
                          type="number"
                          className="form-control"
                          defaultValue={cartItem.qty}
                          min="1"
                          readOnly={!!updatingByCartId[cartItem.id]}
                          onChange={(e) =>
                            handleUpdateCart(
                              e,
                              cartItem.id,
                              cartItem.product.id,
                            )
                          }
                        />
                        <span
                          className="input-group-text"
                          id="inputGroup-sizing-sm"
                        >
                          {cartItem.product.unit}
                        </span>
                      </div>
                    </td>
                    <td className="text-end">
                      {currency(cartItem.final_total)}
                    </td>
                  </tr>
                ))}
              </>
            )}
          </tbody>
          <tfoot>
            <tr>
              <td className="text-end" colSpan="4">
                總計
              </td>
              <td className="text-end">{currency(cart.final_total)}</td>
            </tr>
          </tfoot>
        </table>

        {/* 結帳頁面 */}
        <div className="row justify-content-center">
          <h2 className="text-center mb-4">填寫訂單資訊</h2>
          <form className="col-md-6" onSubmit={onSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email <span className="text-danger">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                placeholder="請輸入 Email"
                {...register("email", {
                  required: "請輸入 Email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email 格式不正確",
                  },
                })}
              />
              <div className="invalid-feedback">{errors.email?.message}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                收件人姓名 <span className="text-danger">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                placeholder="請輸入姓名"
                {...register("name", {
                  required: "請輸入姓名",
                  maxLength: {
                    value: 20,
                    message: "姓名最多20個字",
                  },
                })}
              />
              <div className="invalid-feedback">{errors.name?.message}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="tel" className="form-label">
                收件人電話 <span className="text-danger">*</span>
              </label>
              <input
                id="tel"
                name="tel"
                type="tel"
                className={`form-control ${errors.tel ? "is-invalid" : ""}`}
                placeholder="請輸入電話"
                {...register("tel", {
                  required: "請輸入電話號碼",
                  pattern: {
                    value: /^(0[2-8]\d{7}|09\d{8})$/,
                    message: "電話格式不正確 (市話或手機)",
                  },
                })}
              />
              <div className="invalid-feedback">{errors.tel?.message}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">
                收件人地址 <span className="text-danger">*</span>
              </label>
              <input
                id="address"
                name="address"
                type="text"
                className={`form-control ${errors.address ? "is-invalid" : ""}`}
                placeholder="請輸入地址"
                {...register("address", {
                  required: "請輸入地址",
                })}
              />
              <div className="invalid-feedback">{errors.address?.message}</div>
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                留言
              </label>
              <textarea
                id="message"
                className="form-control"
                cols="30"
                rows="10"
                {...register("message")}
              ></textarea>
            </div>
            <div className="text-end">
              <button
                type="submit"
                className="btn btn-danger"
                disabled={!isValid}
              >
                送出訂單
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Toast */}
      {/* <div className="toast-container position-fixed top-0 end-0 p-3">
        <div
          ref={toastRef}
          id="orderSuccessToast"
          className="toast align-items-center text-bg-success border-0"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="d-flex">
            <div className="toast-body fs-5 d-flex align-items-center gap-1">
              <i className="fa-regular fa-circle-check"></i> 訂單已成功送出！
            </div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
        </div>
      </div> */}
    </>
  );
}
