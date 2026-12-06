import { Outlet } from "react-router";
import SideNav from "./Navigation/SideNav";

export default function AppLayout() {
    return (
        <div>
            <SideNav />
            <Outlet />
        </div>
    )
}
