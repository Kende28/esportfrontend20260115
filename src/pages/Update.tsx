import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Verseny } from "../interfaces/VersenyInterface";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

export function Update() {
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
      <form action={"Patch"}>
        <table>
          <tr>
            <td>
              <label>Cím: </label>
            </td>
            <td>
              <input id="cim" type="text" value={verseny?.cim} />
            </td>
          </tr>
          <tr>
            <td>
              <label>Játék: </label>
            </td>
            <td>
              <input id="jatek" type="text" value={verseny?.jatek} />
            </td>
          </tr>
          <tr>
            <td>
              <label>Leírás: </label>
            </td>
            <td>
              <input id="leiras" type="text" value={verseny?.leiras} />
            </td>
          </tr>
          <tr>
            <td>
              <label>Nevezési díj: </label>
            </td>
            <td>
              <input
                id="nevezesi_dij"
                type="text"
                value={verseny?.nevezesi_dij}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label>Max résztvevő: </label>
            </td>
            <td>
              <input
                id="max_resztvevo"
                type="number"
                value={verseny?.max_resztvevo}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label>Kezdés dátuma: </label>
            </td>
            <td>
              <input
                id="cim"
                type="text"
                value={verseny?.kezdes_datuma.toString()}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label>Online: </label>
            </td>
            <td>
              <select id="online" onSelect={()=> {}}>
                <option value="true">Igen</option>
                <option value="false">Nem</option>
              </select>
            </td>
          </tr>
        </table>
      </form>
    </>
  );
}
