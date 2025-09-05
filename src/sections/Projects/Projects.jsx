import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../constants/constants";
const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen max-w-7xl mx-auto p-8 flex flex-col space-y-12 items-center justify-center"
    >
      <h1 className="dark:text-white text-center">Projects</h1>
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
