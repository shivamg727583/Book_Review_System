
export default function Loader({text}) {
  return (
    <div className="fixed inset-0 flex items-center justify-center  bg-opacity-30 z-50">
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 border-4 border-t-indigo-600 border-b-indigo-600 border-gray-200 rounded-full animate-spin"></div>
        <p className="mt-4 text-indigo-700 font-semibold">{text}</p>
      </div>
    </div>
  );
}
