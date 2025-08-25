export default function PokemonCard({ name, rarity, cardNo, power, image }) {
  const getBorderColor = () => {
    switch (power.toLowerCase()) {
      case "fire":
        return "#ff6347";
      case "water":
        return "#1e90ff";
      case "grass":
        return "#32cd32";
      case "lighting":
        return "#ffd700";
      case "double colorless":
        return "#ccc";
      default:
        return "#ddd";
    }
  };

  return (
    <div className="pokemon-card" style={{ borderColor: getBorderColor() }}>
      {image && <img className="pokemon-img" src={image} alt={name} />}
      <p><b>Name:</b> {name}</p>
      <p><b>Rarity:</b> {rarity}</p>
      <p><b>Card No:</b> {cardNo}</p>
      <p><b>Power:</b> {power}</p>
    </div>
  );
}
