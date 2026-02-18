import Navbar from './components/Navbar';
import Banner from './components/Banner';
import MovieRow from './components/MovieRow';
import { movieCategories } from './api/omdb';

function App() {
  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />
      <Banner />
      <main className="-mt-16 md:-mt-24 relative z-10 pb-12">
        {movieCategories.map((category) => (
          <MovieRow
            key={category.query}
            title={category.title}
            query={category.query}
          />
        ))}
      </main>
      <footer className="bg-[#141414] py-8 px-4 md:px-12">
        <div className="text-center text-gray-500 text-sm">
          <p>CineApp - Movie data provided by OMDb API</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
