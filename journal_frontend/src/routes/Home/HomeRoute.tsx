import { DashboardHomeRouteList } from "@/hooks/paths"
import type { DashboardRouteType } from "@/types/DashboardRouteType"
import { Route, Routes } from "react-router-dom"

const HomeRoute = () => {
  return (
    <Routes>
        {DashboardHomeRouteList.map((item: DashboardRouteType) => <Route key={item.id} path={item.path} element={item.element} />)}
    </Routes>
  )
}

export default HomeRoute