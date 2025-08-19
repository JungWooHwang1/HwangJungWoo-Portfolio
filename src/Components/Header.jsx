import { useEffect, useState } from "react";
import "../CSS/Header.css"
import { GiHamburgerMenu } from "react-icons/gi";

export default function Header() {
    const [isTop, setIsTop] = useState(true);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    // 드롭다운 외부 클릭 시 닫기
    useEffect(() => {
        if (!dropdownOpen) return;
        const onClick = (e) => {
            if (!e.target.closest(".Header_Dropdown") && !e.target.closest(".Header_hamburger_Button")) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", onClick);
        return () => document.removeEventListener("mousedown", onClick);
    }, [dropdownOpen]);

    // 네비게이션 버튼 클릭시 id를 기준으로 스크롤 이동
    const handleScroll = (sectionId) => {
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
        setDropdownOpen(false); // 메뉴 클릭 시 닫기
    }

    // 스크롤 위치에 따라 헤더의 배경색 변경
    useEffect(() => {
        const onScroll = () => {
            setIsTop(window.scrollY < 10);
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);





    return (
        <div className={`Header${isTop ? " Header--transparent" : ""}`}>
            <div className="Header_Content">
                <button className="Header__Button" onClick={() => handleScroll("main")}>HJW_Portfolio</button>
                <nav className="Header_Nav">
                    <button className="Header_Nav_Button" onClick={() => handleScroll("about")}>About me</button>
                    <button className="Header_Nav_Button" onClick={() => handleScroll("skills")}>Skill</button>
                    <button className="Header_Nav_Button" onClick={() => handleScroll("projects")}>Project</button>
                    <button className="Header_Nav_Button" onClick={() => handleScroll("career")}>Career</button>
                </nav>
                <button
                    className="Header_hamburger_Button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                >
                    <GiHamburgerMenu />
                </button>
                {/* 드롭다운 메뉴 */}
                {dropdownOpen && (
                    <div className="Header_Dropdown">
                        <button className="Header_Nav_Button" onClick={() => handleScroll("about")}>About me</button>
                        <button className="Header_Nav_Button" onClick={() => handleScroll("skills")}>Skill</button>
                        <button className="Header_Nav_Button" onClick={() => handleScroll("projects")}>Project</button>
                        <button className="Header_Nav_Button" onClick={() => handleScroll("career")}>Career</button>
                    </div>
                )}
            </div>
        </div>
    )
}
