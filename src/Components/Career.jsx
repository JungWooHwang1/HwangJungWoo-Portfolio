import "../CSS/Career.css";
import CareerCard from "../common/CareerCard";
import Idlinkmove from "../common/Idlinkmove"

export default function Career() {
    return (
        <section id="career" className="Career">
            <div className="Career_Content">
                <Idlinkmove sectionname="CAREER" sectionId="career" />
                <CareerCard
                    logoimg
                    backgroundimg
                    companyname="I don't have a career yet"
                    companyperiod="2025.08"
                    companyroles={["Role 1", "Role 2"]}
                    companyworks={[
                        {
                            title: "Work Title 1",
                            period: "2025.01 - 2025.06",
                            description: "Description of work 1."
                        },
                        {
                            title: "Work Title 2",
                            period: "2025.01 - 2025.06",
                            description: "Description of work 2."
                        }
                    ]}
                />

            </div>
        </section>
    )
}
