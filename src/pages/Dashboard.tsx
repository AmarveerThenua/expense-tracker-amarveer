import Navbar from '../components/dashboard/Navbar'
import Main from '../components/dashboard/Main'
import Bottom from '../components/dashboard/Bottom'
const Dashboard = () => {
    return (
        <div className="w-full min-h-screen bg-[#0E101E] text-white py-2 pr-4">
            <Navbar />
            <Main />
            <Bottom />
        </div>
    )
}

export default Dashboard
