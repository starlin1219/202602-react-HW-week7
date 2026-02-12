import Swal from "sweetalert2";

const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2000,
});

export const showToast = (icon = "success", title = "操作成功") => {
  Toast.fire({
    icon,
    title,
  });
};

export const toast = {
  success: (title = "操作成功") => showToast("success", title),
  error: (title = "發生錯誤") => showToast("error", title),
  warning: (title = "請注意") => showToast("warning", title),
  info: (title = "提示") => showToast("info", title),
};
