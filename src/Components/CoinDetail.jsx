import { useEffect, useState } from "react";
import { useParams } from "react-router";
import CoinChart from "./CoinChart";

const API_KEY = import.meta.env.VITE_APP_API_KEY;

function CoinDetails() {
  const { symbol } = useParams();
  const [fullDetails, setFullDetails] = useState(null);

  const coinText = fullDetails?.textData?.[symbol];
  const coinNumbers = fullDetails?.numbers?.[symbol]?.USD;

  useEffect(() => {
    const getCoinDetail = async () => {
      const details = await fetch(
        `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${symbol}&tsyms=USD&api_key=${API_KEY}`,
      );
      const description = await fetch(
        `https://min-api.cryptocompare.com/data/all/coinlist?fsym=${symbol}&api_key=${API_KEY}`,
      );

      const detailsJson = await details.json();
      const descripJson = await description.json();

      setFullDetails({
        numbers: detailsJson.DISPLAY,
        textData: descripJson.Data,
      });
    };

    getCoinDetail().catch(console.error);
  }, [symbol]);

  return (
    <div className="coin-detail-page">
      <h1>{fullDetails?.textData[symbol].FullName}</h1>
      <img
        className="images"
        src={`https://www.cryptocompare.com${
          fullDetails?.numbers[symbol].USD.IMAGEURL
        }`}
        alt={`Small icon for ${symbol} crypto coin`}
      />
      <div className="coinsummary">
        {" "}
        {fullDetails?.textData[symbol].Description}
      </div>
      <br></br>
      <div>
        This coin was built with the algorithm{" "}
        {fullDetails?.textData[symbol].Algorithm}{" "}
      </div>
      <table className="coin-table">
        <tbody>
          <tr>
            <th>Launch Date </th>
            <td>{coinText?.AssetLaunchDate || "Not available"}</td>
          </tr>
          <tr>
            <th>Website </th>
            <td>{coinText?.AssetWebsiteUrl || "Not available"}</td>
          </tr>
          <tr>
            <th>Whitepaper </th>
            <td>{coinText?.AssetWhitepaperUrl || "Not available"}</td>
          </tr>
          <tr>
            <th>Monetary Symbol </th>
            <td>{coinText?.Symbol || symbol}</td>
          </tr>
          <tr>
            <th>Market </th>
            <td>{coinNumbers?.MARKET || "Not available"}</td>
          </tr>
          <tr>
            <th>Last Transaction </th>
            <td>{coinNumbers?.LASTTRADEID || "Not available"}</td>
          </tr>
          <tr>
            <th>Last Transaction Value</th>
            <td>{coinNumbers?.LASTVOLUME || "Not available"}</td>
          </tr>
          <tr>
            <th>Volume </th>
            <td>{coinNumbers?.VOLUME24HOUR || "Not available"}</td>
          </tr>
          <tr>
            <th>Today's Open Price </th>
            <td>{coinNumbers?.OPENDAY || "Not available"}</td>
          </tr>
          <tr>
            <th>Highest Price during the Day </th>
            <td>{coinNumbers?.HIGHDAY || "Not available"}</td>
          </tr>
          <tr>
            <th>Lowest Price during the Day </th>
            <td>{coinNumbers?.HIGHDAY || "Not available"}</td>
          </tr>
          <tr>
            <th>Change from Previous Day </th>
            <td>{coinNumbers?.CHANGEPCTDAY || "Not available"}</td>
          </tr>
          <tr>
            <th>Market Cap </th>
            <td>{coinNumbers?.MKTCAP || "Not available"}</td>
          </tr>
        </tbody>
      </table>
      <CoinChart symbol={symbol} market={coinNumbers?.MARKET} />
    </div>
  );
}

export default CoinDetails;
