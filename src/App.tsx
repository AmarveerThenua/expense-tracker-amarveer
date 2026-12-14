import UserLayout from "./layout/UserLayout"
import { Route, Routes } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Setting from "./pages/Setting"
import Transctions from "./pages/transactions"
import Analytics from "./pages/Analytics"
const App = () => {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route element={<UserLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/setting" element={<Setting />} />
          <Route path="/transactions" element={<Transctions />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </div >
  )
}

export default App
