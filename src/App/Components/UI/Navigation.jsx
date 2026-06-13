function Navigation() {
  return (
    <nav className="w-full bg-slate-900 text-white px-8 py-4 flex items-center justify-between shadow-md">
      <h1 className="text-xl font-bold">
        AI Resume Screening
      </h1>

      <ul className="flex items-center gap-6 text-sm font-medium">
        <li className="hover:text-cyan-400 cursor-pointer">Home</li>
        <li className="hover:text-cyan-400 cursor-pointer">Upload Resume</li>
        <li className="hover:text-cyan-400 cursor-pointer">Analysis</li>
        <li className="hover:text-cyan-400 cursor-pointer">Ranking</li>
        <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
      </ul>

      <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm">
        Get Started
      </button>
    </nav>
  );
}

export default Navigation;