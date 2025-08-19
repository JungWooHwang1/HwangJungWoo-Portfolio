import "../CSS/Skills.css"
import { GoLink } from "react-icons/go";
import { MdLanguage } from "react-icons/md";
import { IoLogoHtml5 } from "react-icons/io";
import { BsDatabaseFillAdd } from "react-icons/bs";
import { MdLogoDev } from "react-icons/md";
import SkillSet from "../common/SkillSet";
import Idlinkmove from "../common/Idlinkmove"


export default function Skills() {

    return (
        <section id="skills" className="Skills">
            <div className="Skills_Content">
                <Idlinkmove sectionname="SKILL" sectionId="skills" />
                <div className="Skills_Skill-sets">
                    <SkillSet
                        icon={<MdLanguage />}
                        language={"Language"}
                        skills={["HTML", "CSS", "JavaScript", "TypeScript", "Java"]}
                        colors={["#E34F26", "#1572B6", "#F7DF1E", "#3178C6", "#C60001"]}
                    />
                    <SkillSet
                        icon={<IoLogoHtml5 />}
                        language={"Front-end"}
                        skills={["React"]}
                        colors={["#61DAFB",]}
                    />

                    <SkillSet
                        icon={<BsDatabaseFillAdd />}
                        language={"Back-end"}
                        skills={["Spring Boot", "Firebase", "MySQL"]}
                        colors={["#6CB52D", "#FFC400", "#00758F"]}

                    />
                    <SkillSet
                        icon={<MdLogoDev />}
                        language={"DevOps"}
                        skills={["AWS(EC2)"]}
                        colors={["#2A3645"]}
                    />

                </div>
            </div>

        </section >



    );
}
