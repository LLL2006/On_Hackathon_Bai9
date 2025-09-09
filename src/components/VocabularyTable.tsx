import React from "react";

interface Word {
  id: number;
  english: string;
  vietnamese: string;
}

interface VocabularyTableProps {
  words: Word[];
  onEdit: (word: Word) => void;
  onDelete: (id: number) => void;
}

export default function VocabularyTable({ words, onEdit, onDelete }: VocabularyTableProps) {
  return (
    <table style={{
      width: "100%",
      backgroundColor: "white",
      borderRadius: "8px",
    }}>
      <thead>
        <tr style={{ backgroundColor: "#f8f9fa" }}>
          <th style={thStyle}>Tiếng Anh</th>
          <th style={thStyle}>Tiếng Việt</th>
          <th style={thStyle}>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {words.map((word) => (
          <tr key={word.id} style={{ borderBottom: "1px solid #e9ecef" }}>
            <td style={tdStyle}>{word.english}</td>
            <td style={tdStyle}>{word.vietnamese}</td>
            <td style={tdStyle}>
              <button onClick={() => onEdit(word)} style={btnEdit}>✏️</button>
              <button onClick={() => onDelete(word.id)} style={btnDelete}>🗑️</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const thStyle: React.CSSProperties = {
  textAlign: "left",
  padding: "12px",
  fontSize: "14px",
  color: "#495057"
};

const tdStyle: React.CSSProperties = {
  padding: "12px",
  fontSize: "14px",
  color: "#212529"
};

const btnEdit: React.CSSProperties = {
  backgroundColor: "#ffc107",
  border: "none",
  borderRadius: "4px",
  padding: "6px 10px",
  marginRight: "6px",
  cursor: "pointer"
};

const btnDelete: React.CSSProperties = {
  backgroundColor: "#dc3545",
  border: "none",
  borderRadius: "4px",
  padding: "6px 10px",
  cursor: "pointer",
  color: "white"
};
