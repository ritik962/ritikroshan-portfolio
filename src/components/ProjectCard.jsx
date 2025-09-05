const ProjectCard = ({ project }) => {
  return (
    <a
      href="#"
      className="max-w-64 mx-auto text-center hover:scale-110 transition-all duration-200"
    >
      <div className="bg-white rounded-3xl aspect-square mb-2">
        <img
          className="w-auto h-auto object-cover"
          src={project.image}
          alt={project.name}
        />
      </div>
      <h3 className="dark:text-neutral-100 font-bold font-roboto">
        {project.name}
      </h3>
      <p className="dark:text-neutral-300">{project.description}</p>
    </a>
  );
};

export default ProjectCard;
