import "./Pagination.css"

interface Props  {
  totalPages: number,
  currentPage: number,
  onPageChange: (page: number) => void
};

export const Pagination = ({currentPage,onPageChange,totalPages}:Props) => {
const pages = [];


  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      pages.push(i);
    } else if (
      pages[pages.length - 1] !== "..." &&
      ((i < currentPage - 1 && i > 1) || (i > currentPage + 1 && i < totalPages))
    ) {
      pages.push("...");
    }
  }

  return (
    <div className="pagination-container">
      <button
        className="pagination-arrow"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        &lt;
      </button>

      {pages.map((page, idx) =>
        page === "..." ? (
          <span key={idx} className="pagination-ellipsis">
            ...
          </span>
        ) : (
          <button
            key={idx}
            className={`pagination-page ${page === currentPage ? "active" : ""}`}
            onClick={() => onPageChange(page as number)}
          >
            {page}
          </button>
        )
      )}

      <button
        className="pagination-arrow"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        &gt;
      </button>
    </div>
  );
}
