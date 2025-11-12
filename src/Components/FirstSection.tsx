import { useCallback, useEffect, useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      display: false,
    },
  },
  elements: { point: { radius: 0 } },
  scales: {
    // to remove the labels
    x: {
      ticks: {
        display: false,
      },
      border: {
        display: false,
      },
      // to remove the x-axis grid
      grid: {
        drawBorder: false,
        display: false,
      },
    },
    // to remove the y-axis labels
    y: {
      ticks: {
        display: false,
        beginAtZero: true,
      },
      border: {
        display: false,
      },
      // to remove the y-axis grid
      grid: {
        drawBorder: false,
        display: false,
      },
    },
  },
};

interface CurrencyData {
  TYPE: string;
  IMAGEURL: string;
  FROMSYMBOL: string;
  PRICE: number;
  TOSYMBOL: string;
  FLAGS: string;
  CHANGEPCT24HOUR: number;
}

interface CryptocurrencyData {
  USD: CurrencyData;
  // Add other currency codes if needed
}

interface Cryptocurrency {
  BTC: CryptocurrencyData;
  ETH: CryptocurrencyData;
  USDT: CryptocurrencyData;
}

const initialData: Cryptocurrency = {
  BTC: {
    USD: {
      // Initial values for BTC USD data
      TYPE: "",
      IMAGEURL: "",
      FROMSYMBOL: "",
      PRICE: 60000,
      TOSYMBOL: "",
      FLAGS: "",
      CHANGEPCT24HOUR: 0.0,
      // Initialize other properties with appropriate types
    },
  },
  ETH: {
    USD: {
      // Initial values for ETH USD data
      TYPE: "",
      IMAGEURL: "",
      FROMSYMBOL: "",
      PRICE: 3000,
      TOSYMBOL: "",
      FLAGS: "",
      CHANGEPCT24HOUR: 0.0,
      // Initialize other properties with appropriate types
    },
  },
  USDT: {
    USD: {
      // Initial values for USDT USD data
      TYPE: "",
      IMAGEURL: "",
      FROMSYMBOL: "",
      PRICE: 1,
      TOSYMBOL: "",
      FLAGS: "",
      CHANGEPCT24HOUR: 0.0,
      // Initialize other properties with appropriate types
    },
  },
};

const FirstSection = () => {

  return (
    <>
      <div className="relative h-[347px] lg:h-[366px] md:pt-[180px] pt-[160px] bg-[#49509B]" id="first-section">
        {/* TOP PART */}
        <div className="relative overflow-hidden">
          <h1 className="text-white text-[28px] md:text-[48px] font-bold leading-[1] text-center">
          Ethereum wallet<br className="lg:hidden sm:block"/> address validator
            
          </h1>
          <p className="text-[16px] md:text-[22px] font-light ibm-plex-sans text-center text-white text-opacity-60 mt-[5px] md:mt-[5px]">
            Connect the ETH wallet to check for <br className="lg:hidden sm:block"/>valid syntax
          </p>
        </div>
      </div>
    </>
  );
};

export default FirstSection;
