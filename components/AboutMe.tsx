import React from "react";
import userData from "@/lib/data";

export default function AboutMe() {
  return (
    <section className="bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto h-48 bg-white dark:bg-gray-800">
        <h1 className="text-5xl md:text-9xl font-bold py-20 text-center md:text-left">
          Présentation
        </h1>
      </div>
      <div className="bg-[#F1F1F1] -mt-10 dark:bg-gray-900">
        <div className="text-container max-w-6xl mx-auto pt-20">
          <p
            className="leading-loose text-2xl md:text-4xl font-semibold mx-4"
            style={{ lineHeight: "3rem" }}
          >
            {userData.about.title}
          </p>
        </div>
      </div>
      <div className="bg-[#F1F1F1] dark:bg-gray-900 px-4">
        <div className="pt-20 grid grid-cols-1 md:grid-cols-3 max-w-6xl mx-auto gap-y-20 gap-x-20">
          {/* Social Buttons */}
          <div className="inline-flex flex-col">
            <div>
              <h1 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                Contact
              </h1>
              <p className="text-lg text-gray-700 mt-4 dark:text-gray-300">
                Pour me contacter, envoyez moi un{" "}
                <a
                  href={`mailto:${userData.email}`}
                  className="text-gray-800 border-b-2 border-gray-800 dark:border-gray-300 font-bold dark:text-gray-300"
                >
                  email
                </a>{" "}
              </p>
            </div>
            {/* Social Links */}
            <h1 className="text-xl font-semibold text-gray-700 mt-8 dark:text-gray-200">
              Réseaux sociaux
            </h1>
            <div className="mt-4 ml-4">
              <div className="flex flex-row justify-start items-center">
                <a
                  href={userData.socialLinks.github}
                  className="flex flex-row items-center space-x-4 group"
                >
                  <div className="my-4">&rarr;</div>
                  <div className="text-lg text-gray-700 font-mono relative overflow-hidden dark:text-gray-300">
                    <div className="absolute h-0.5 w-full bg-gray-400 bottom-0 transform -translate-x-24 group-hover:translate-x-0 transition duration-300"></div>
                    GitHub
                  </div>
                </a>
              </div>
              <div className="flex flex-row justify-start items-center">
                <a
                  href={userData.socialLinks.linkedin}
                  className="flex flex-row items-center space-x-4 group"
                >
                  <div className="my-4">&rarr;</div>
                  <div className="text-lg text-gray-700 font-mono relative overflow-hidden dark:text-gray-300">
                    <div className="absolute h-0.5 w-full bg-gray-400 bottom-0 transform -translate-x-24 group-hover:translate-x-0 transition duration-300"></div>
                    LinkedIn
                  </div>
                </a>
              </div>
              <div className="flex flex-row justify-start items-center">
                <a
                  href={userData.socialLinks.malt}
                  className="flex flex-row items-center space-x-4 group"
                >
                  <div className="my-4">&rarr;</div>
                  <div className="text-lg text-gray-700 font-mono relative overflow-hidden dark:text-gray-300">
                    <div className="absolute h-0.5 w-full bg-gray-400 bottom-0 transform -translate-x-28 group-hover:translate-x-0 transition duration-300"></div>
                    Malt
                  </div>
                </a>
              </div>
            </div>
          </div>
          {/* Text area */}
          <div className="col-span-1 md:col-span-2">
            {userData.about.description?.map((desc, idx) => (
              <p
                key={idx}
                className={`text-xl text-gray-800 mb-4 dark:text-gray-300 whitespace-pre-line ${
                  desc.match(/^[\u{1F300}-\u{1F6FF}\u{2600}-\u{26FF}]/u)
                    ? "font-bold text-2xl mt-8"
                    : ""
                }`}
              >
                {desc}
              </p>
            ))}

            <h1 className="bg-red-500 text-3xl rounded-md px-2 py-1 inline-block font-bold text-gray-50">
              Tech Stack
            </h1>
            <div className="flex flex-row flex-wrap mt-8">
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/python/python.png"
                  className="max-h-full max-w-full"
                  alt="Python"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/flask/flask.png"
                  className="max-h-full max-w-full"
                  alt="Flask"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/docker/docker.png"
                  className="max-h-full max-w-full"
                  alt="Docker"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="/stimulus.png"
                  className="max-h-full max-w-full"
                  alt="Stimulus"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img src="/nodejs.png" className="max-h-full max-w-full" alt="Node.js" />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/javascript/javascript.png"
                  className="max-h-full max-w-full"
                  alt="JavaScript"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/html/html.png"
                  className="max-h-full max-w-full"
                  alt="HTML"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/css/css.png"
                  className="max-h-full max-w-full"
                  alt="CSS"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/react/react.png"
                  className="max-h-full max-w-full"
                  alt="React"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img src="/next.png" className="max-h-full max-w-full" alt="Next.js" />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img src="/ruby.png" className="max-h-full max-w-full" alt="Ruby" />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img src="/rails.png" className="max-h-full max-w-full" alt="Rails" />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/git/git.png"
                  className="max-h-full max-w-full"
                  alt="Git"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img src="/heroku.png" className="max-h-full max-w-full" alt="Heroku" />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img
                  src="https://raw.githubusercontent.com/github/explore/80688e429a7d4ef2fca1e82350fe8e3517d3494d/topics/mongodb/mongodb.png"
                  className="max-h-full max-w-full"
                  alt="MongoDB"
                />
              </div>
              <div className="bg-white rounded-md p-2 shadow-sm mx-4 my-4 h-20 w-20 flex items-center justify-center">
                <img src="/postgre.png" className="max-h-full max-w-full" alt="PostgreSQL" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
