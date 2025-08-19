import "../CSS/About.css"
import AboutMeInfo from "../common/AboutMeInfo";
import Idlinkmove from "../common/Idlinkmove"

export default function About() {
    console.log("About component rendered");
    return (
        <section id="about" className="About_Me">
            <div className="About_Me_Content">
                <Idlinkmove sectionname="ABOUT ME" sectionId="about" />
                <div className="About_Me_Infos">
                    <AboutMeInfo icon="person" label="이름" value="황정우" />
                    <AboutMeInfo icon="phone" label="전화번호" value="010-8652-9267" />
                    <AboutMeInfo icon="email" label="이메일" value="xhdpc123@naver.com" />
                    <AboutMeInfo icon="school" label="최종학력" value="대림대학교" />
                    <AboutMeInfo icon="location" label="위치" value="안산시 단원구" />
                    <AboutMeInfo icon="birthday" label="생년월일" value="2001-12-01" />
                </div>

            </div>
        </section>


    );
}
