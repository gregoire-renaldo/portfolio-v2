import React from "react";
import userData from "@/lib/data";

interface ProjectCardProps {
  title: string;
  link: string;
  imgUrl: string | string[];
  number: string;
  type?: string;
}

export const ProjectCard = ({ title, link, imgUrl, number, type }: ProjectCardProps) => {
  const isMobile = type === "mobile";
  
  return (
    <a
      href={link}
      className={`w-full block shadow-2xl ${isMobile ? 'bg-gray-200 dark:bg-gray-800 rounded' : ''}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className={`rounded relative overflow-hidden ${isMobile ? 'p-4 md:p-8 flex justify-center gap-4' : ''}`}>
        {isMobile && Array.isArray(imgUrl) ? (
          <div className="flex justify-center gap-4 w-full">
            {imgUrl.map((url, idx) => (
              <div key={idx} className="h-72 md:h-96 w-auto overflow-hidden rounded-lg shadow-lg">
                 <img
                  src={url}
                  alt={title}
                  className="transform hover:scale-110 transition duration-2000 ease-out object-contain h-full"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="h-72 object-cover">
            <img
              src={Array.isArray(imgUrl) ? imgUrl[0] : imgUrl}
              alt={title}
              className="transform hover:scale-125 transition duration-2000 ease-out object-cover h-full w-full"
            />
          </div>
        )}
        
        <h1 className="absolute top-10 left-10 text-gray-50 font-bold text-xl bg-red-500 rounded-md px-2">
          {title}
        </h1>
        <h1 className="absolute bottom-10 left-10 text-gray-50 font-bold text-xl">
          {number.length === 1 ? "0" + number : number}
        </h1>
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
