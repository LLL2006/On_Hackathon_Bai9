import React from "react";

interface DeleteModalProps {
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteModal({ show, onClose, onConfirm }: DeleteModalProps) {
  if (!show) return null;

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "24px",
        borderRadius: "8px",
        width: "300px",
        textAlign: "center"
      }}>
        <h3 style={{ marginBottom: "16px" }}>Xóa từ này?</h3>
        <p style={{ marginBottom: "20px", color: "#6c757d" }}>
          Bạn có chắc muốn xóa không?
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
          <button onClick={onConfirm} style={{
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "6px",
            cursor: "pointer"
          }}>
            Xóa
          </button>
          <button onClick={onClose} style={{
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: "6px",
            cursor: "pointer"
          }}>
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
}
