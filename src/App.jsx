import { useState, useEffect } from "react";
import "./App.css";
import PokemonList from "./components/PokemonList";

function App() {
  const [pokemonData, setPokemonData] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const pokemonsPerPage = 8; // сколько карточек на странице
  const totalPokemons = 50; // ограничим, например, 50 первых
  const totalPages = Math.ceil(totalPokemons / pokemonsPerPage);
  useEffect(() => {
    async function fetchPokemons() {
      try {
        setLoading(true);
        const offset = (currentPage - 1) * pokemonsPerPage;
        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${pokemonsPerPage}&offset=${offset}`
        );
        const data = await res.json();

        const detailedData = await Promise.all(
          data.results.map(async (p) => {
            const pokeRes = await fetch(p.url);
            const pokeData = await pokeRes.json();
            return {
              name: pokeData.name,
              image: pokeData.sprites.other["official-artwork"].front_default,
              power: pokeData.types[0].type.name,
              rarity: pokeData.base_experience > 150 ? "Rare" : "Common",
              cardNo: pokeData.id,
            };
          })
        );

        setPokemonData(detailedData);
        setLoading(false);
      } catch (error) {
        console.error("Ошибка загрузки:", error);
        setLoading(false);
      }
    }

    fetchPokemons();
  }, [currentPage]);
  const filteredPokemons = pokemonData.filter((p) =>
    p.name.toLowerCase().includes(searchName.toLowerCase())
  );
  const sortByRarity = () => {
    const sorted = [...pokemonData].sort((a, b) =>
      a.rarity.localeCompare(b.rarity)
    );
    setPokemonData(sorted);
  };
  const sortByPower = () => {
    const sorted = [...pokemonData].sort((a, b) =>
      a.power.localeCompare(b.power)
    );
    setPokemonData(sorted);
  };
  const sortByName = () => {
    const sorted = [...pokemonData].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    setPokemonData(sorted);
  };
  const getPageNumbers = () => {
    let start = Math.max(1, currentPage - 1);
    let end = Math.min(totalPages, start + 3);

    if (end - start < 3) {
      start = Math.max(1, end - 3);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="app">
      <h1 className="title">
        <img
          src="/pokemon-title.png"
          alt="Pokemon 1999"
          style={{ maxWidth: "489px", maxHeight: "108px" }}
        />
      </h1>
      <div className="filters-container">
        <div className="control-group">
          <span>Search by name:</span>
          <input type="text" placeholder="Pokemon name" value={searchName} onChange={(e) => setSearchName(e.target.value)}/>
        </div>
        <div className="control-group">
          <span>Choose your pokemon:</span>
          <div className="btns">
            <button onClick={sortByName}>Pokemon name</button>
            <button onClick={sortByRarity}>Pokemon rarity</button>
            <button onClick={sortByPower}>Pokemon power</button>
          </div>
        </div>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <PokemonList pokemons={filteredPokemons} />
      )}
      <div className="pagination">
        {getPageNumbers().map((num) => (
          <button
            key={num}
            className={num === currentPage ? "active" : ""}
            onClick={() => setCurrentPage(num)}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
