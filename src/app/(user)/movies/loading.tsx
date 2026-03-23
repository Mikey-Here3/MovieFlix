export default function LoadingMovies() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
        <div className="space-y-4">
          <div className="h-10 w-64 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg"></div>
          <div className="h-5 w-96 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-md"></div>
        </div>
        <div className="flex space-x-4 mt-6 md:mt-0">
          <div className="h-10 w-48 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg"></div>
          <div className="h-10 w-32 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg"></div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={n} className="rounded-2xl overflow-hidden bg-gray-200 dark:bg-gray-800 animate-pulse aspect-[2/3] w-full">
            <div className="w-full h-full bg-gradient-to-t from-gray-300 dark:from-gray-700 to-transparent"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
