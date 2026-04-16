import { Outlet } from "react-router-dom"
import Header from "../components/headrs/Header"
import Footer from "../components/footer/Footer"

export default function Layout() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
