import { useState } from 'react';

const FALLBACK_IMAGE = 'https://via.placeholder.com/300x450/1a1a1a/666666?text=No+Poster';

const MovieCard = ({ movie }) => {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const posterUrl = movie.Poster !== 'N/A' && !imageError
    ? movie.Poster
    : FALLBACK_IMAGE;

  return (
    <div
      className="relative flex-shrink-0 w-32 md:w-40 lg:w-48 cursor-pointer transition-all duration-300 ease-out"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? 'scale(1.08)' : 'scale(1)',
        zIndex: isHovered ? 10 : 1,
      }}
    >
      <div className="relative overflow-hidden rounded-md shadow-lg">
        <img
          src={posterUrl}
          alt={movie.Title}
          className="w-full h-48 md:h-56 lg:h-72 object-cover"
          onError={() => setImageError(true)}
          loading="lazy"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <h3 className="text-white text-sm font-semibold line-clamp-2">
              {movie.Title}
            </h3>
            <p className="text-gray-400 text-xs mt-1">{movie.Year}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
