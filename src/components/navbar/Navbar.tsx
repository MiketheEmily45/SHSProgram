import './NavbarStyle.css'

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="w-full px-2 py-3 bg-midnightblue text-white text-2xl flex 
      gap-4 space-x-4 items-center font-bold shadow-xlg">
        <img src="/SHSlogo.png" 
        alt="logo"
        className="w-15 h-auto"/>
        <h1 className="text-yellow shadow-md">SHS Program</h1>
        <div className="flex gap-4 ml-auto">
          <a href="/" className="hover:text-yellow transition-colors duration-300 text-orange">Home</a>
          <a href="/transcript" className="hover:text-yellow transition-colors duration-300 text-orange">Transcript Typing</a>
          <a href="/visual" className="hover:text-yellow transition-colors duration-300 text-orange">Visual Typing</a>
          <a href="/results" className="hover:text-yellow transition-colors duration-300 text-orange">Results</a>
        </div>
      </div>
    </div>
  )
}