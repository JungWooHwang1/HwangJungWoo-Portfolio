import { GoLink } from "react-icons/go";
import "../CSS/Career.css";
import CareerCard from "../common/CareerCard";
import back1 from "../img/back1.jpg";
import back2 from "../img/back2.jpg";

export default function Career() {
    return (
        <section id="career" className="Career">
            <div className="Career_Content">
                <div className="Section_Title">
                    <h3 className="Section_Title_Text">CAREER</h3>
                    <button className="Section_Title_Link_Button">
                        <GoLink style={{
                            position: "absolute",
                            height: "100%",
                            width: "100%",
                            left: 0,
                            top: 0,
                            right: 0,
                            bottom: 0,
                            color: "black"
                        }} />
                    </button>
                </div>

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
