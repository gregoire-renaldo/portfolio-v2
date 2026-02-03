import React from "react";
import Link from "next/link";
import userData from "@/lib/data";
import { ProjectCard } from "./Projects";

export default function FavouriteProjects() {
  return (
    <div className="bg-[#F1F1F1] -mt-40 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center pt-40 mx-10 md:my-20 lg:my-0">
          <h1 className="text-6xl lg:text-9xl max-w-lg font-bold text-gray-800 mt-20 mb-10 md:my-0 md:text-white dark:text-gray-100 text-center">
            Derniers projets
          </h1>
          <Link
            href="/projects"
            className="transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 hover:bg-blue-600 duration-300 mb-20 px-8 py-4 rounded-md bg-blue-500 shadow-lg text-xl font-semibold flex flex-row space-x-4 items-center text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="currentColor"
              className="bi bi-arrow-up-right-square"
              stroke="4"
              strokeWidth="4"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M15 2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2zM0 2a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2zm5.854 8.803a.5.5 0 1 1-.708-.707L9.243 6H6.475a.5.5 0 1 1 0-1h3.975a.5.5 0 0 1 .5.5v3.975a.5.5 0 1 1-1 0V6.707l-4.096 4.096z"
              />
            </svg>
            <p>Voir Tout</p>
          </Link>
        </header>

        {/* Dynamic Grid pulled from userData.projects. Slice top 3 for Favourite. */}
        <div className="grid md:grid-cols-3 gap-8 lg:-mt-0 pb-40 px-4 md:px-0">
          {userData.projects.slice(0, 3).map((proj, idx) => (
             <div 
               key={idx} 
               className={idx === 0 ? "md:col-span-3" : idx === 1 ? "md:col-span-2" : "md:col-span-1"}
             >
                <ProjectCard
                  title={proj.title}
                  link={proj.link}
                  imgUrl={proj.imgUrl}
                  number={`${idx + 1}`}
                  type={proj.type}
                  stack={proj.stack}
                />
             </div>
          ))}
        </div>
      </div>
    </div>
  );
}
