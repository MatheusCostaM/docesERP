import { useEffect, useState } from "react";

export const useFetch = (api, method, body) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}${api}`, {
          method: method,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          body: body ? JSON.stringify(body) : null
        });

        if (!response.ok) throw new Error("Erro ao buscar dados");

        const json = await response.json();
        setData(json);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    load();
  }, [api]);

  return { data, loading, error };
};
