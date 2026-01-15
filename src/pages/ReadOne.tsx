import { useEffect, useState } from "react";
import type { Verseny } from "../interfaces/VersenyInterface";
import { useParams } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

export function ReadOne() {
  const [verseny, setVerseny] = useState<Verseny>();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    const read = async () => {
      try {
        const res = await fetch(`http://localhost:3000/versenyek/${id}`, {
          method: "POST",
        });
        const data = await res.json();
        setVerseny(data);
      } catch (err) {
        console.log(err);
      }
    };
    read();
  }, []);
  return (
    <>
      <table className="table">
        <tbody>
          <tr>
            <td><p>Cím: </p></td>
            <td>{verseny?.cim}</td>
          </tr>
          <tr>
            <td><p>Játék: </p></td>
            <td>{verseny?.jatek}</td>
          </tr>
          <tr>
            <td><p>Laírás: </p></td>
            <td>{verseny?.leiras}</td>
          </tr>
          <tr>
            <td><p>Nevezési díj: </p></td>
            <td>{verseny?.nevezesi_dij}</td>
          </tr>
          <tr>
            <td><p>Max résztvevő: </p></td>
            <td>{verseny?.max_resztvevo}</td>
          </tr>
          <tr>
            <td><p>Kezdés dátuma: </p></td>
            <td>{verseny?.kezdes_datuma.toString()}</td>
          </tr>
          <tr>
            <td><p>Online: </p></td>
            <td>{verseny?.online ? "Igen" : "Nem"}</td>
          </tr>
          <tr>
            <td><p>Létrehozva: </p></td>
            <td>{verseny?.letrehozva.toString()}</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}
