const API_KEY = '77ffa5cd';
const BASE_URL = 'https://www.omdbapi.com/';

// Mock data for fallback when API is unavailable
const mockMovies = {
  avengers: [
    { Title: 'The Avengers', Year: '2012', imdbID: 'tt0848228', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
    { Title: 'Avengers: Endgame', Year: '2019', imdbID: 'tt4154796', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg' },
    { Title: 'Avengers: Infinity War', Year: '2018', imdbID: 'tt4154756', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg' },
    { Title: 'Avengers: Age of Ultron', Year: '2015', imdbID: 'tt2395427', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTM4OGJmNWMtOTM4Ni00NTE3LTg3MDItZmQxYjc4N2JhNmUxXkEyXkFqcGdeQXVyNTgzMDMzMTg@._V1_SX300.jpg' },
    { Title: 'The Avengers', Year: '1998', imdbID: 'tt0118661', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BYWE1NTdjOWQtYTQ2Ny00Nzc5LWExYzMtNmRlOThmOTE2N2I4XkEyXkFqcGdeQXVyNjUwNzk3NDc@._V1_SX300.jpg' },
  ],
  batman: [
    { Title: 'The Batman', Year: '2022', imdbID: 'tt1877830', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMDdmMTBiNTYtMDIzNi00NGVlLWIzMDYtZTk3MTQ3NGQxZGEwXkEyXkFqcGdeQXVyMzMwOTU5MDk@._V1_SX300.jpg' },
    { Title: 'Batman Begins', Year: '2005', imdbID: 'tt0372784', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BOTY4YjI2N2MtYmFlMC00ZjcyLTg3YjEtMDQyM2ZjYzQ5YWFkXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg' },
    { Title: 'The Dark Knight', Year: '2008', imdbID: 'tt0468569', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg' },
    { Title: 'The Dark Knight Rises', Year: '2012', imdbID: 'tt1345836', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@._V1_SX300.jpg' },
    { Title: 'Batman', Year: '1989', imdbID: 'tt0096895', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BZDNjOGNhN2UtNmNhMC00YjU4LWEzMmUtNzRiNGIxZjA2ZjFhXkEyXkFqcGdeQXVyMTU0OTM5ODc1._V1_SX300.jpg' },
  ],
  star: [
    { Title: 'Star Wars: Episode IV - A New Hope', Year: '1977', imdbID: 'tt0076759', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BOTA5NjhiOTAtZWM0ZC00MWNhLThiMzEtZDFkOTk2OTU1ZDJkXkEyXkFqcGdeQXVyMTA4NDI1NTQx._V1_SX300.jpg' },
    { Title: 'Star Wars: Episode V - The Empire Strikes Back', Year: '1980', imdbID: 'tt0080684', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BYmU1NDRjNDgtMzhiMi00NjZmLTg5NGItZDNiZjU5NTU4OTE0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg' },
    { Title: 'Star Trek', Year: '2009', imdbID: 'tt0796366', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMjE5NDQ5OTE4Ml5BMl5BanBnXkFtZTcwOTE3NDIzMw@@._V1_SX300.jpg' },
    { Title: 'Interstellar', Year: '2014', imdbID: 'tt0816692', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
    { Title: 'A Star Is Born', Year: '2018', imdbID: 'tt1517451', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNmE5ZmE3OGItNTdlNC00YmMxLWEzNjctYzAwOGQ5ODg0OTI0XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
  ],
  comedy: [
    { Title: 'The Hangover', Year: '2009', imdbID: 'tt1119646', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNGQwZjg5YmYtY2VkNC00NzliLTljYTctNzI5NmU3MjE2ODQzXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg' },
    { Title: 'Superbad', Year: '2007', imdbID: 'tt0829482', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BY2VkMDg4ZTYtN2M3Yy00NWZhLWE2NDMtNzk2MWY5MWM0MDY0XkEyXkFqcGdeQXVyODY5Njk4Njc@._V1_SX300.jpg' },
    { Title: 'Step Brothers', Year: '2008', imdbID: 'tt0838283', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BOTkyMjA0MzEzN15BMl5BanBnXkFtZTcwNDM2MDYyMw@@._V1_SX300.jpg' },
    { Title: 'Bridesmaids', Year: '2011', imdbID: 'tt1478338', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMjAyOTgxNjQ1N15BMl5BanBnXkFtZTcwMzI0NzM1NA@@._V1_SX300.jpg' },
    { Title: '21 Jump Street', Year: '2012', imdbID: 'tt1232829', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTQ2NDczODkxM15BMl5BanBnXkFtZTcwMjg3NjAyNw@@._V1_SX300.jpg' },
  ],
  thriller: [
    { Title: 'Gone Girl', Year: '2014', imdbID: 'tt2267998', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BMTk0MDQ3MzAzOV5BMl5BanBnXkFtZTgwNzU1NzE3MjE@._V1_SX300.jpg' },
    { Title: 'Se7en', Year: '1995', imdbID: 'tt0114369', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMi00OTk4LTg3NWUtNmVhMTAzNTNjYjcyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg' },
    { Title: 'Shutter Island', Year: '2010', imdbID: 'tt1130884', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BYzhiNDkyNzktNTZmYS00ZTBkLTk2MDAtM2U0YjU1MzgxZjgzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
    { Title: 'The Silence of the Lambs', Year: '1991', imdbID: 'tt0102926', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BNjNhZTk0ZmEtNjJhMi00YzFlLWE1MmEtYzM1M2ZmMGMwMTU4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg' },
    { Title: 'Zodiac', Year: '2007', imdbID: 'tt0443706', Type: 'movie', Poster: 'https://m.media-amazon.com/images/M/MV5BN2UwNDc5NmEtNjVjZS00OTI5LWE5YjctMWM3ZjBiZGYwMGI2XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg' },
  ],
};

const mockMovieDetails = {
  tt0848228: { Title: 'The Avengers', Year: '2012', Rated: 'PG-13', Runtime: '143 min', Genre: 'Action, Sci-Fi', Director: 'Joss Whedon', Plot: "Earth's mightiest heroes must come together to stop Loki and his alien army from enslaving humanity.", imdbRating: '8.0', Poster: 'https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg' },
  tt4154796: { Title: 'Avengers: Endgame', Year: '2019', Rated: 'PG-13', Runtime: '181 min', Genre: 'Action, Adventure, Drama', Director: 'Anthony Russo, Joe Russo', Plot: 'After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos\' actions and restore balance to the universe.', imdbRating: '8.4', Poster: 'https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg' },
};

export const searchMovies = async (query) => {
  try {
    const response = await fetch(`${BASE_URL}?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
    
    if (!response.ok) {
      // Fall back to mock data
      const queryLower = query.toLowerCase();
      if (mockMovies[queryLower]) {
        return { success: true, movies: mockMovies[queryLower], isMock: true };
      }
      return { success: false, error: 'API unavailable', movies: [] };
    }
    
    const data = await response.json();
    
    if (data.Response === 'True') {
      return { success: true, movies: data.Search };
    } else {
      // Fall back to mock data on API error
      const queryLower = query.toLowerCase();
      if (mockMovies[queryLower]) {
        return { success: true, movies: mockMovies[queryLower], isMock: true };
      }
      return { success: false, error: data.Error, movies: [] };
    }
  } catch (error) {
    // Fall back to mock data on network error
    const queryLower = query.toLowerCase();
    if (mockMovies[queryLower]) {
      return { success: true, movies: mockMovies[queryLower], isMock: true };
    }
    return { success: false, error: error.message, movies: [] };
  }
};

export const getMovieDetails = async (imdbId) => {
  try {
    const response = await fetch(`${BASE_URL}?i=${imdbId}&apikey=${API_KEY}`);
    
    if (!response.ok) {
      // Fall back to mock data
      if (mockMovieDetails[imdbId]) {
        return { success: true, movie: mockMovieDetails[imdbId], isMock: true };
      }
      return { success: false, error: 'API unavailable', movie: null };
    }
    
    const data = await response.json();
    
    if (data.Response === 'True') {
      return { success: true, movie: data };
    } else {
      if (mockMovieDetails[imdbId]) {
        return { success: true, movie: mockMovieDetails[imdbId], isMock: true };
      }
      return { success: false, error: data.Error, movie: null };
    }
  } catch (error) {
    if (mockMovieDetails[imdbId]) {
      return { success: true, movie: mockMovieDetails[imdbId], isMock: true };
    }
    return { success: false, error: error.message, movie: null };
  }
};

export const movieCategories = [
  { title: 'Trending Now', query: 'avengers' },
  { title: 'Action Movies', query: 'batman' },
  { title: 'Sci-Fi Adventures', query: 'star' },
  { title: 'Comedy Hits', query: 'comedy' },
  { title: 'Thriller', query: 'thriller' },
];
