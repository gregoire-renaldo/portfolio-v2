import React from "react";
import userData from "@/lib/data";

interface ProjectCardProps {
  title: string;
  link: string;
  imgUrl: string | string[];
  number: string;
  type?: string;
  stack?: string[];
}

export const ProjectCard = ({ title, link, imgUrl, number, type, stack }: ProjectCardProps) => {
  const isMobile = type === "mobile";
  
  return (
    <a
      href={link}
      className={`w-full block shadow-2xl bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden group`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-gray-900 dark:text-gray-100 font-bold text-2xl">
              {title}
            </h1>
            {stack && (
              <div className="flex flex-wrap gap-2">
                {stack.map((item, idx) => (
                  <span key={idx} className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold px-2 py-0.5 rounded border border-blue-200 dark:border-blue-800">
                    {item}
                  </span>
                ))}
              </div>
            )}
          </div>
          <span className="text-gray-400 dark:text-gray-600 font-bold text-3xl opacity-50">
            {number.length === 1 ? "0" + number : number}
          </span>
        </div>
      </div>

      <div className={`relative overflow-hidden ${isMobile ? 'p-6 flex justify-center gap-4' : 'p-4 h-80'}`}>
        {isMobile && Array.isArray(imgUrl) ? (
          <div className="flex justify-center gap-4 w-full">
            {imgUrl.map((url, idx) => (
              <div key={idx} className="h-64 md:h-80 w-auto overflow-hidden rounded-lg shadow-lg">
                 <img
                  src={url}
                  alt={title}
                  className="transform group-hover:scale-105 transition duration-500 ease-out object-contain h-full"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="h-full w-full overflow-hidden rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            <img
              src={Array.isArray(imgUrl) ? imgUrl[0] : imgUrl}
              alt={title}
              className="transform group-hover:scale-105 transition duration-500 ease-out object-cover h-full w-full"
            />
          </div>
        )}
      </div>
    </a>
  );
};

export default function Projects() {
  return (
    <section className="bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto h-48 bg-white dark:bg-gray-800">
        <h1 className="text-5xl md:text-9xl font-bold py-20 text-center md:text-left">
          Projets
        </h1>
      </div>
      {/* Grid starts here */}
      <div className="bg-[#F1F1F1] dark:bg-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 py-20 pb-40">
          {userData.projects.map((proj, idx) => (
            <ProjectCard
              key={idx}
              title={proj.title}
              link={proj.link}
              imgUrl={proj.imgUrl}
              number={`${idx + 1}`}
              type={proj.type}
              stack={proj.stack}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
