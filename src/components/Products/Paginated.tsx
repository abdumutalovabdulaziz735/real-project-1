interface PaginateProps {
    pageCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
}

const Paginated = ({ pageCount, currentPage, onPageChange }: PaginateProps) => {
    return (
        <div className="paginate">
            <button
                className="paginate_btn"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                &lt;
            </button>

            {Array.from({ length: pageCount }, (_, i) => i + 1).map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`paginate_btn ${currentPage === page ? "active" : ""}`}
                >
                    {page}
                </button>
            ))}

            <button
                className="paginate_btn"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === pageCount}
            >
                &gt;
            </button>
        </div>
    );
};

export default Paginated;