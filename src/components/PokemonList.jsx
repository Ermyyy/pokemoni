import PokemonCard from "./PokemonCard";

export default function PokemonList({pokemons}) {
    if (pokemons.length === 0) {
        return <p>No pokemons found</p>;
    }
    return (
        <div className="pokemon-list">
            {pokemons.map((p) => (
                <PokemonCard key={p.cardNo}
                name={p.name}
                rarity={p.rarity}
                cardNo={p.cardNo}
                power={p.power}
                image={p.image}
                />
            ))}
        </div>
    )
}