import { NavLink, Outlet } from "react-router";

export function Main() {
    return<>
        <NavLink to={"/versenyek"}>Listázás</NavLink>
        <NavLink to={"/felvetel"}>Felvétel</NavLink>
        <Outlet></Outlet>
    </>
}