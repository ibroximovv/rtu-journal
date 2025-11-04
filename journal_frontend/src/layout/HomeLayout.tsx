import { Footer, Header, Navbar } from "@/modules"
import HomeRoute from "@/routes/Home/HomeRoute"

const HomeLayout = () => {
    return (
        <>
            <Navbar />
            <Header />
            <HomeRoute />
            <Footer />
        </>
    )
}

export default HomeLayout