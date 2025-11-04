import { paths } from "@/hooks/paths"
import { Home, Login, Register } from "@/pages/Auth"
import { Route, Routes } from "react-router-dom"

const AuthRoute = () => {
  return (
    <Routes>
        <Route path={paths.home} element={<Home />} />
        <Route path={paths.login} element={<Login />} />
        <Route path={paths.register} element={<Register />} />
    </Routes>
  )
}

export default AuthRoute