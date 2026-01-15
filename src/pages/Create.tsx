import { useEffect, useState } from "react";
import type { Verseny } from "../interfaces/VersenyInterface";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

export function Create() {
  const [verseny, setVerseny] = useState<Verseny>();
  const [cim, setCim] = useState("")
  const [jatek, setJatek] = useState("")
  const [leiras, setLeiras] = useState("")
  const [nevezesiDij, setNevezesiDij] = useState(0)
  const [maxResztvevo, setMaxResztvevo] = useState(0)
  const [kezdesDatuma, setKezdesDatum] = useState<Date>()
  const [online, setOnline] = useState<boolean>(true)

  return (
    <>
      <form action={"Post"}>
        <table>
          <tr>
            <td>
              <label>Cím: </label>
            </td>
            <td>
              <input id="cim" type="text" value={cim} />
            </td>
          </tr>
          <tr>
            <td>
              <label>Játék: </label>
            </td>
            <td>
              <input id="jatek" type="text" value={jatek} />
            </td>
          </tr>
          <tr>
            <td>
              <label>Leírás: </label>
            </td>
            <td>
              <input id="leiras" type="text" value={leiras} />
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
                value={nevezesiDij}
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
                value={maxResztvevo}
                onChange={(e) => setMaxResztvevo(e)}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label>Kezdés dátuma: </label>
            </td>
            <td>
              <input
                id="kezdes_datuma"
                type="date"
                value={kezdesDatuma?.toString()}
                onChange={(e) => setKezdesDatum(e)}
              />
            </td>
          </tr>
          <tr>
            <td>
              <label>Online: </label>
            </td>
            <td>
              <select>
                <option value="true">Igen</option>
                <option value="false">Nem</option>
              </select>
            </td>
          </tr>
        </table>
        <button onClick={() => {}}></button>
      </form>
    </>
  );
}
