import PaginationButton from "./PaginationButton";
import PaginationInfo from "./PaginationInfo";

export default function Pagination({ page, pages, setPage }) {
  return (
    <div className="md:fixed mt-6 md:mt-0  left-0 w-full flex justify-center md:bottom-6">
      <PaginationButton disabled={page <= 1} onClick={() => setPage(page - 1)}>
        Previous
      </PaginationButton>

      <PaginationInfo page={page} pages={pages} />

      <PaginationButton disabled={page >= pages} onClick={() => setPage(page + 1)}>
        Next
      </PaginationButton>
    </div>
  );
}

// 