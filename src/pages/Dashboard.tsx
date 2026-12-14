
import Navbar from '../components/dashboard/Navbar'
import Main from '../components/dashboard/Main'
import Bottom from '../components/dashboard/Bottom'

const Dashboard = () => {
    return (
        <div className="w-full min-h-screen overflow-x-hidden bg-[#0E101E] text-white py-2 px-3 sm:pr-4">
            <Navbar />
            <Main />
            <Bottom />
        </div>
    )
}

export default Dashboard
