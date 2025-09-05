const SkillList = ({ skill, darkMode }) => {
  return (
    <div>
      <span className="flex items-center gap-1.5">
        <img
          className="h-6 w-6 aspect-square"
          src={darkMode ? skill.icon.dark : skill.icon.light}
          alt={skill.name}
        />
        <p className="dark:text-neutral-200">{skill.name}</p>
      </span>
    </div>
  );
};

export default SkillList;
