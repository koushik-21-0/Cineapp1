import { useState, useEffect } from 'react';
import { searchMovies, getMovieDetails } from '../api/omdb';

const FALLBACK_BANNER = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80';

const Banner = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [backgroundImage, setBackgroundImage] = useState(FALLBACK_BANNER);

  useEffect(() => {
    const fetchBannerMovie = async () => {
      setLoading(true);
      const result = await searchMovies('avengers');
      
      if (result.success && result.movies.length > 0) {
        const randomIndex = Math.floor(Math.random() * Math.min(result.movies.length, 5));
        const selectedMovie = result.movies[randomIndex];
        
        const detailsResult = await getMovieDetails(selectedMovie.imdbID);
        if (detailsResult.success) {
          setMovie(detailsResult.movie);
          if (detailsResult.movie.Poster && detailsResult.movie.Poster !== 'N/A') {
            setBackgroundImage(detailsResult.movie.Poster);
          }
        } else {
          setMovie(selectedMovie);
          if (selectedMovie.Poster && selectedMovie.Poster !== 'N/A') {
            setBackgroundImage(selectedMovie.Poster);
          }
        }
      }
      setLoading(false);
    };

    fetchBannerMovie();
  }, []);

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (loading) {
    return (
      <div className="relative h-[70vh] md:h-[85vh] bg-gray-900 animate-pulse">
        <div className="absolute bottom-20 left-4 md:left-12 space-y-4">
          <div className="h-12 w-64 bg-gray-800 rounded" />
          <div className="h-4 w-96 bg-gray-800 rounded" />
          <div className="h-4 w-80 bg-gray-800 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative h-[70vh] md:h-[85vh] bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundPosition: 'center 20%',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
      
      <div className="absolute bottom-16 md:bottom-24 left-4 md:left-12 max-w-2xl z-10">
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          {movie?.Title || 'Featured Movie'}
        </h1>
        
        {movie?.Plot && (
          <p className="text-sm md:text-base lg:text-lg text-gray-200 mb-6 line-clamp-3 drop-shadow">
            {truncateText(movie.Plot, 200)}
          </p>
        )}
        
        <div className="flex flex-wrap gap-3 mb-6">
          {movie?.Year && (
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded text-white text-sm">
              {movie.Year}
            </span>
          )}
          {movie?.imdbRating && movie.imdbRating !== 'N/A' && (
            <span className="px-3 py-1 bg-yellow-500/80 rounded text-black text-sm font-semibold flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {movie.imdbRating}
            </span>
          )}
          {movie?.Runtime && movie.Runtime !== 'N/A' && (
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded text-white text-sm">
              {movie.Runtime}
            </span>
          )}
          {movie?.Genre && (
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded text-white text-sm">
              {movie.Genre.split(',')[0]}
            </span>
          )}
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded hover:bg-gray-200 transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
            Play
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-gray-500/70 text-white font-semibold rounded hover:bg-gray-500/90 transition-colors backdrop-blur-sm">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
