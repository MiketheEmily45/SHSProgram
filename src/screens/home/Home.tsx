import './HomeStyle.css'
import Navbar from '../../components/navbar/Navbar'
import Footbar from '../../components/footbar/Footbar'

export default function Home() {
  return (
    <div className="home">
      <Navbar />
      <h1 className="text-3xl font-bold text-center mt-10">Home</h1>
      <Footbar />
    </div>
  )
}