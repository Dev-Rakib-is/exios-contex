import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

const noteContex = createContext();

export const notecProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  //   Fetch notes
  const fetchNotex = async () => {
    setLoading(true);
    try {
      const res = await api.get("/");
      setNotes(res.data.slice(0, 10));
    } catch (err) {
      console.error("fetch in error", err);
      setError("faild to notes Error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotex();
  }, []);

  return (
    <noteContex.Provider value={{ notes, loading, error, fetchNotex }}>
      {children}
    </noteContex.Provider>
  );
};

export const useNotes = () => useContext(noteContex);
