import { useEffect } from "react";
import { RotatingLines } from "react-loader-spinner";

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    background: "rgba(255, 255, 255, 0.75)",
    backdropFilter: "blur(4px)",
    display: "grid",
    placeItems: "center",
  },
  text: {
    fontSize: "14px",
    color: "#333",
  },
};

export default function FullPageLoading({ show = false, text = "載入中..." }) {
  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [show]);

  if (!show) return null;

  return (
    <div
      style={styles.overlay}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <div>
        <RotatingLines
          visible={true}
          width="56"
          color="grey"
          strokeWidth="5"
          animationDuration="0.75"
        />
        <div style={styles.text}>{text}</div>
      </div>
    </div>
  );
}
