import { useEffect, useState } from "react";
import { Link } from "react-router";

const API_KEY = import.meta.env.VITE_APP_API_KEY;

const CoinInfo = ({ image, name, symbol, isSearching }) => {
  const [price, setPrice] = useState(null);

  useEffect(() => {
    if (!isSearching) {
      setPrice(null);
      return;
    }

    async function getCoinPrice() {
      const priceCall = await fetch(
        `https://min-api.cryptocompare.com/data/price?fsym=${symbol}&tsyms=USD&api_key=${API_KEY}`,
      );
      const json = await priceCall.json();
      setPrice(json);
    }
    getCoinPrice().catch(console.error);
  }, [symbol, isSearching]);

  return (
    <li className="main-list">
      <Link
        style={{ color: "White" }}
        to={`/coinDetails/${symbol}`}
        key={symbol}
      >
        <img
          className="icons"
          src={`https://www.cryptocompare.com${image}`}
          alt={`Small icon for ${name} crypto coin`}
        />
        {name}
        {price && price.USD ? ` $${price.USD} USD` : null}
      </Link>
    </li>
  );
};

export default CoinInfo;
