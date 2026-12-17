import { Header } from "./header/header"
import { MainDashboard } from "./main-dashboard/main-dashboard"
import { Sidebar } from "./sidebar/sidebar"

export const DashboardPage = () => {
    return (
        <div className="w-full">
            <div className="flex gap-4 w-full h-screen">
                <div className="w-1/5 border-2 h-full">
                <Sidebar />
                </div>
                <div className="w-4/5 border-4 flex flex-col gap-4 h-full">
                <Header/>
                <MainDashboard/>
                </div>
            </div>
        </div>
    )
}