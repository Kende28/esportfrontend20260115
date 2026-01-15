import { useEffect, useState } from "react";
import type { Verseny } from "../interfaces/VersenyInterface";
import { NavLink } from "react-router";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

export function Read() {
  const [versenyek, setVersenyek] = useState<Verseny[]>([]);

  const read = async () => {
    const res = await fetch("http://localhost:3000/versenyek", {
      method: "POST",
    });
    const data = await res.json();
    setVersenyek(data);
  };

  const remove = async (id: number) => {
    await fetch(`http://localhost:3000/versenyek/${id}`, {
      method: "DELETE",
    });
    read()
  };

  useEffect(() => {
    read()
  }, []);

  return (
    <>
      <table className="table">
        <thead>
          <tr>
            <th>Cím</th>
            <th>Játék</th>
            <th>Leírás</th>
            <th>Nevezési díj</th>
            <th>Max résztvevő</th>
            <th>Kezdés dátuma</th>
            <th>Online</th>
            <th>Létrehozva</th>
          </tr>
        </thead>
        <tbody>
          {versenyek.map((verseny) => (
            <tr key={verseny.id}>
              <td>{verseny.cim}</td>
              <td>{verseny.jatek}</td>
              <td>{verseny.leiras}</td>
              <td>{verseny.nevezesi_dij}</td>
              <td>{verseny.max_resztvevo}</td>
              <td>{verseny.kezdes_datuma.toString()}</td>
              <td>{verseny.online ? "Igen" : "Nem"}</td>
              <td>{verseny.letrehozva.toString()}</td>
              <td>
                <NavLink
                  to={`/verseny/${verseny.id}`}
                  style={{ textDecoration: "none" }}
                >
                  🔍
                </NavLink>
                <NavLink
                  to={`/modositas/${verseny.id}`}
                  style={{ textDecoration: "none" }}
                >
                  ⚙️
                </NavLink>
                <span
                  style={{ cursor: "pointer" }}
                  onClick={() => remove(verseny.id)}
                >
                  🚫
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
