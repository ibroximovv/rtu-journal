import { DashboardRouteList } from "@/hooks/paths"
import type { DashboardRouteType } from "@/types/DashboardRouteType"
import { Route, Routes } from "react-router-dom"

const DashboardRoute = () => {
  return (
    <Routes>
        {DashboardRouteList.map((item: DashboardRouteType) => <Route key={item.id} path={item.path} element={item.element} />)}
    </Routes>
  )
}

export default DashboardRoute