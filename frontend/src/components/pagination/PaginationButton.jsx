export default function PaginationButton({ disabled, onClick, children }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className= {`px-3 py-1 border rounded-lg ${disabled? 'hover:bg-none' : 'hover:bg-gray-100 dark:hover:bg-gray-700 transition-all hover:cursor-pointer'} disabled:opacity-50 text-xs sm:text-base`}
    >
      {children}
    </button>
  );
}
