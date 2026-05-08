import Footbar from "../../components/footbar/Footbar";
import Navbar from "../../components/navbar/Navbar";

export default function Visual() {
    return (
        <div className="visual">
            <Navbar />
            <h1 className="text-3xl font-bold text-center mt-10">Visual Typing</h1>
            <Footbar />
        </div>
    )
}