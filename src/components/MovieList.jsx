
export default function MovieList({
    movies,
    selectedMovie,
    onMovieChange,
    error,
  }) {
    return (
      <div className="mb-10">
  
        <p className="text-xl font-bold mb-6">
          เลือกหนังที่คุณชอบ
          <span className="text-red-500"> *</span>
        </p>
  
        <div className="space-y-12">
  
          {movies.map((movie) => (
            <label
              key={movie.title}
              className="flex items-start gap-4 cursor-pointer"
            >
              <input
                type="radio"
                name="movie"
                value={movie.title}
                checked={selectedMovie === movie.title}
                onChange={onMovieChange}
                className="w-6 h-6 mt-1 accent-purple-600"
              />
  
              <span>
                <span className="block text-lg">
                  {movie.title} ({movie.year})
                </span>
  
                <span className="block text-gray-500 text-lg">
                  Director: {movie.director}
                </span>
              </span>
            </label>
          ))}
  
        </div>
  
        {error && (
          <p className="text-red-500 text-sm mt-4">
            {error}
          </p>
        )}
  
      </div>
    );
  }
  