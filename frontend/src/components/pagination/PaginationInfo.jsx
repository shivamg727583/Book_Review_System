export default function PaginationInfo({ page, pages }) {
  return (
    <span className="px-3 py-1 text-gray-700 dark:text-gray-100 text-xs sm:text-base">
      Page {page} of {pages}
    </span>
  );
}
