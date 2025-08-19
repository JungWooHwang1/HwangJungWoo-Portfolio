import "../CSS/Project.css"
import ProjectItem from "../common/ProjectItem" 
import Idlinkmove from "../common/Idlinkmove"
import projectImages from "../common/projectImages"


export default function Project() {
    console.log("Project component rendered");
    return (
        <section id="projects" className="Project">
            <div className="Project_Content">
                <Idlinkmove sectionname="PROJECT" sectionId="projects" />
                <div className="Project_Details">
                    <ProjectItem
                        title="밥심(Bapsim)"
                        inProgress = {true}  //프로젝트 완성 미완성일 배경색을 변경함 true = 회색빛 
                        period="🚧개발중 (1人 개인프로젝트)"
                        summaryTitle="1인 가구와 혼밥족을 위한, 외롭지 않은 식사 플랫폼 "
                        details={[
                            "1인 가구의 지속적인 증가와 함께 ‘혼밥’이 일상이 되었지만, 여전히 외롭고 어색함을 느끼는 사람들이 많습니다.",
                            "혼밥족을 위한 정보, 장소, 사람을 연결해주는 전용 플랫폼이 부재합니다."
                        ]}
                        
                        technologies="React Native, TypeScript, Firebase"
                        readmeUrl="https://raw.githubusercontent.com/JungWooHwang1/mukbang/main/README.md"
                        images={projectImages.bapsim}
                    />
                    <ProjectItem
                        title="HJW_Portfolio"
                        period="2025.08 (1人 개인프로젝트)"
                        summaryTitle="나만의 포트폴리오 웹 사이트"
                        details={[
                            "나만의 포트폴리오 사이트 개발",
                            "이미지 캐러셀 기능 구현",
                            "프로젝트 섹션 플립 기능 구현"
                        ]}
                        url="https://hwangjungwoo-portfolio.web.app/"       
                        showurl = "https://hwangjungwoo-portfolio.web.app/"
                        technologies="React, Firebase"
                        readmeUrl="https://raw.githubusercontent.com/JungWooHwang1/HwangJungWoo-portfolio/master/README.md"
                        images={projectImages.portfolio}
                    />
                    <ProjectItem
                        title="찾아드림"
                        period="2024.12 (4人 팀 프로젝트)"
                        summaryTitle="유저들간 분실물 신고 및 수배 사이트"
                        details={[
                            "유저 커뮤니티를 이용해 정보검색",
                            "내 위치를 중심으로 신고된 분실물 확인",
                            "커뮤니티를 이용한 신고된 분실물 및 습득물 확인"
                        ]}
                        images= {projectImages.pathfinder}
                        technologies="React, Spring Boot, MySQL, AWS(EC2)"
                        readmeUrl="https://raw.githubusercontent.com/JungWooHwang1/PathFinder/main/README.md"
                        
                    />
                    <ProjectItem
                        title="2024Hackathon"
                        period="2024.07 (2人 팀 프로젝트)"
                        summaryTitle="데이터를 기반으로 소득과 스트레스/우울의 상관관계를 분석"
                        details={[
                            "데이터 마이닝을 통한 상관관계 분석",
                            "D3.js 라이브러리를 활용하여 지역간 소득과 행복도를 시각화",
                        ]}
                        
                        technologies="React, D3.js, "
                        readmeUrl="https://raw.githubusercontent.com/JungWooHwang1/2024Hackertone/main/README.md"
                    />
                    <ProjectItem
                        title="Create By Yourself"
                        period="2024.06 (6人 팀 프로젝트)"
                        summaryTitle="AI와 함께하는 나만의 그림일기"
                        details={[
                            "구독한 GPT API를 가져와 이미지 생성",
                            "GEMINI 프롬프트 생성 API를 가져와 프롬프트 생성",
                            "유저가 프롬프트를 입력 GEMINI가 처음입력한 프롬프트를 기준으로 새로운 프롬프트를 생성후 유저에게 역질문 생성, AI가 서로 문답한걸 토대로 이미지 생성",
                            "유저의 하루를 비추는 그림일기 생성"
                        ]}
                        url="Project url goes here."
                        images= {projectImages.cby}
                        technologies="HTML, CSS, JavaScript, Spring Boot, Flask"
                        readmeUrl="https://raw.githubusercontent.com/JungWooHwang1/3-1_Web_Project/main/README.md"
                    />

                </div>


            </div>
        </section >

    );
}
