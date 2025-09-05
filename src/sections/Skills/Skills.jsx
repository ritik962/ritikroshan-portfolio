import SkillList from "../../components/SkillList";
import { skills } from "../../constants/constants";
const Skills = ({ darkMode }) => {
  return (
    <section
      id="projects"
      className="min-h-screen max-w-7xl mx-auto p-8 flex flex-col space-y-12 items-center justify-center"
    >
      <h1 className="dark:text-white">Skills</h1>
      <div className="space-y-8 max-w-48 md:max-w-full">
        {["Language", "Framework/Library", "Version Control"].map(
          (category) => (
            <div className="text-center space-y-4" key={category}>
              {category === "Language" ? null : (
                <hr className="dark:text-white max-w-64 mx-auto" />
              )}
              <div className="flex items-center justify-center gap-8 flex-wrap">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <SkillList
                      darkMode={darkMode}
                      key={skill.id}
                      skill={skill}
                    />
                  ))}
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
};

export default Skills;
