import './App.css'
import Home from './screens/home/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Visual from './screens/visualtyping/Visual'
import Transcript from './screens/transcripttyping/Transcript'
import Results from './screens/results/Results'

function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/transcript" element={<Transcript />} />
          <Route path="/visual" element={<Visual />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
