import { useState } from "react";

const SearchBar = ({ onCitySelect }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const handleInputChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length >= 3) {
      try {
        const baseUrl = "https://geocoding-api.open-meteo.com/v1/search";
        const encodingCityName = encodeURIComponent(value);
        const url = `${baseUrl}?name=${encodingCityName}&country=5`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.results) {
          setSuggestions(data.results);
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        setSuggestions([]);
      }
    }
  };

  const handleSuggestionsClick = (city) => {
    setQuery(city.name);
    setSuggestions([]);
    onCitySelect(city);
  };

  return (
    <div className="relative max-w-md mx-auto mb-8">
      <input
        value={query}
        onChange={(e) => handleInputChange(e)}
        className="w-full px-4 py-3 rounded-xl bg-white/20 backdrop-blur-md text-white placeholder-white/70 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent transaction-all duration-200"
        type="text"
        placeholder="Search for a city..."
      />

      {suggestions.length > 0 && (
      <ul className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blue-md rounded-xl border border-white-30 shadow-lg z-50 overflow-hidden">
        {suggestions.map((city, index) => (
          <li
            key={index}
            onClick={() => handleSuggestionsClick(city)}
            className="px-4 py-3 text-left text-gray-700 hover:bg-blue-500 transition-colors duration-150 border-b border-gray-100 last:border-b-0 cursor-pointers "
          >
            {city.name} - {city.country}
          </li>
        ))}
      </ul>
      )}
    </div>
  );
};

export default SearchBar;
