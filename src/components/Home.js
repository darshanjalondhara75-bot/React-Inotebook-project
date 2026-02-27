import { Notes } from "./Notes";
import { useContext, useEffect } from "react";
import noteContext from "../context/notes/noteContext";

export const Home = () => {
  const { getNotes } = useContext(noteContext);

  useEffect(() => {
    getNotes();
  }, [getNotes]);

  return (
    <div>

    <Notes/>
    </div>
  );
};
