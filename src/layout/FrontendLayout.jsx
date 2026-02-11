import { Outlet } from "react-router";
import BaseHeader from "../components/BaseHeader";
import BaseFooter from "../components/BaseFooter";
import { useSelector } from "react-redux";
import FullPageLoading from "../components/FullPageLoading";

export default function FrontendLayout() {
  const cartStatus = useSelector((state) => state.cart.status);
  const productStatus = useSelector((state) => state.product.detail.status);
  const productListStatus = useSelector((state) => state.product.list.status);
  const show =
    cartStatus === "loading" ||
    productStatus === "loading" ||
    productListStatus === "loading";

  return (
    <>
      <div className="front-layout-container">
        <BaseHeader />
        <main className="page-content">
          <Outlet />
        </main>
        <BaseFooter />
      </div>

      <FullPageLoading show={show} />
    </>
  );
}
