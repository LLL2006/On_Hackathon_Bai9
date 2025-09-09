import React from "react";

interface AddFormProps {
  englishInput: string;
  vietnameseInput: string;
  editingId: number | null;
  errors: { english: string; vietnamese: string };
  onEnglishChange: (value: string) => void;
  onVietnameseChange: (value: string) => void;
  onSubmit: () => void;
  onCancel: () => void;
}

export default function AddForm({
  englishInput,
  vietnameseInput,
  editingId,
  errors,
  onEnglishChange,
  onVietnameseChange,
  onSubmit,
  onCancel
}: AddFormProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") onSubmit();
  };

  return (
    <div style={{
      backgroundColor: "white",
      padding: "24px",
      borderRadius: "0 0 8px 8px",
      marginBottom: "24px"
    }}>
      <h2 style={{
        color: "#4a9b5e",
        fontSize: "18px",
        fontWeight: "600",
        marginBottom: "20px",
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }}>
        ➕ Thêm từ mới
      </h2>

      <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
        <div style={{ flex: 1 }}>
          <input
            type="text"
            placeholder="Từ tiếng Anh"
            value={englishInput}
            onChange={(e) => onEnglishChange(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{
              width: "100%",
              padding: "12px 16px",
              border: errors.english ? "2px solid #dc3545" : "2px solid #e9ecef",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          />
          {errors.english && (
            <div style={{ color: "#dc3545", fontSize: "12px", marginTop: "4px" }}>
              {errors.english}
            </div>
          )}
        </div>

        <div style={{ flex: 1 }}>
          <input
            type="text"
            placeholder="Nghĩa tiếng Việt"
            value={vietnameseInput}
            onChange={(e) => onVietnameseChange(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{
              width: "100%",
              padding: "12px 16px",
              border: errors.vietnamese ? "2px solid #dc3545" : "2px solid #e9ecef",
              borderRadius: "6px",
              fontSize: "14px",
            }}
          />
          {errors.vietnamese && (
            <div style={{ color: "#dc3545", fontSize: "12px", marginTop: "4px" }}>
              {errors.vietnamese}
            </div>
          )}
        </div>

        <button
          onClick={onSubmit}
          style={{
            backgroundColor: "#4a9b5e",
            color: "white",
            borderRadius: "6px",
            padding: "12px 20px",
            cursor: "pointer",
            whiteSpace: "nowrap"
          }}
        >
          {editingId ? "Cập nhật" : "Thêm"}
        </button>
        {editingId && (
          <button
            onClick={onCancel}
            style={{
              backgroundColor: "#6c757d",
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "12px 16px",
              cursor: "pointer"
            }}
          >
            Hủy
          </button>
        )}
      </div>
    </div>
  );
}
