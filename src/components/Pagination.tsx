
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "20px", gap: "8px" }}>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={{
            padding: "8px 14px",
            borderRadius: "6px",
            border: "1px solid #dee2e6",
            backgroundColor: page === currentPage ? "#4a9b5e" : "white",
            color: page === currentPage ? "white" : "#212529",
            cursor: "pointer",
            fontWeight: 500
          }}
        >
          {page}
        </button>
      ))}
    </div>
  );
}
