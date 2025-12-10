import React from 'react'

function Hero() {
    return (
        <div className="home-container min-h-screen bg-gray-50 text-gray-800 px-6 py-10">
      {/* Header Section */}
      <header className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-4">
          Hello, I am Ansh Gupta
        </h1>

        <p className="text-lg leading-relaxed text-gray-700">
          This project combines all the Slab 1 tasks into a unified client-side
          routing application built with <strong>React</strong> and 
          <strong> Tailwind CSS</strong>.  
          It uses <code className="px-2 py-1 bg-gray-200 rounded">react-router-dom</code> 
          to navigate between three main pages:  
          <strong> Home</strong>, <strong>Text Translator</strong>, and 
          <strong> Random Strings Generator</strong>.
        </p>
      </header>

      {/* Features Section */}
      <section className="features max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Key Features Implemented
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          
          {/* Home Page Feature */}
          <div className="feature bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition-transform duration-300">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">Home Page</h3>
            <p className="text-gray-700">
              A clean landing page with intuitive navigation, a project overview,
              and quick links to the translator and random string generator tools.
            </p>
          </div>

          {/* Text Translator Feature */}
          <div className="feature bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition-transform duration-300">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">Text Translator</h3>
            <p className="text-gray-700">
              Accepts English text and translates it into a selected language
              using RapidAPI, offering smooth input handling and clear, real-time output.
            </p>
          </div>

          {/* Random String Generator Feature */}
          <div className="feature bg-white shadow-lg rounded-xl p-6 hover:scale-105 transition-transform duration-300 md:col-span-2">
            <h3 className="text-xl font-semibold text-indigo-600 mb-2">Random Strings Generator</h3>
            <p className="text-gray-700">
              Generates customizable random strings using React hooks like{" "}
              <code className="bg-gray-200 px-2 py-1 rounded">useState</code>,{" "}
              <code className="bg-gray-200 px-2 py-1 rounded">useEffect</code>, and{" "}
              <code className="bg-gray-200 px-2 py-1 rounded">useCallback</code> for
              optimized performance and clean logic flow.
            </p>
          </div>

        </div>
      </section>
    </div>
    )
}

export default Hero