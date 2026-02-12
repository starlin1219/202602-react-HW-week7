import { RouterProvider } from "react-router";
import router from "./router";
import { AuthProvider } from "./contexts/AuthContext";
import { Provider } from "react-redux";
import store from "./store/store";
import MessageToast from "./components/MessageToast";

function App() {
  return (
    <>
      <Provider store={store}>
        <AuthProvider>
          <MessageToast />
          <RouterProvider router={router} />
        </AuthProvider>
      </Provider>
    </>
  );
}

export default App;
