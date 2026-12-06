import { NavLink } from "react-router"
import { sideItems } from "./sideItems"


export default function SideNav() {
    return (
        <aside className="flex flex-col gap-8 bg-nav py-6 px-4">
            <h2 className="font-bold px-2 text-xl">Let's Split It</h2>
            <ul className="flex flex-col gap-4">
                {
                    sideItems.map((item) => (
                        <li key={item.id} className="py-2 px-2 rounded-lg has-[a.active]:bg-white cursor-pointer">
                            <NavLink to={item.route} className={({ isActive }) => `${isActive ? "active" : ""}`}>{item.name}</NavLink>
                        </li>
                    ))
                }
            </ul>
        </aside>
    )
}
