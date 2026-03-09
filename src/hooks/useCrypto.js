import { useState, useEffect } from "react";
import { cryptos } from "../data/cryptos";

function useCrypto(id = null) {
  const [data, setData] = useState(id ? null : cryptos);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call delay
    const timer = setTimeout(() => {
      if (id) {
        setData(cryptos.find((c) => c.id === id) || null);
      } else {
        setData(cryptos);
      }
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [id]);

  return { data, loading };
}

export default useCrypto;
