import Sidebar from "../components/common/Sidebar"
import { Outlet } from "react-router-dom"

const UserLayout = () => {
    return (
        <div className="flex">
            <Sidebar />
            <main className="flex-1">
                {<Outlet />}
            </main>

        </div>
    )
}

export default UserLayout
