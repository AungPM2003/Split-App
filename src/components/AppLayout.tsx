import { Outlet } from "react-router";
import SideNav from "./Navigation/SideNav";

export default function AppLayout() {
    return (
        <div className="min-h-dvh grid grid-cols-[225px_1fr] bg-primary">
            <SideNav />
            <div >
                <Outlet />
            </div>
        </div>
    )
}
