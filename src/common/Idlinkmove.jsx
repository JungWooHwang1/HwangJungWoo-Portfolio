import { GoLink } from "react-icons/go";

export default function Idlinkmove({

  sectionname,
  sectionId
  
}) {

    // 섹션 이동 함수
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="Section_Title">
      <h3 className="Section_Title_Text">{sectionname}</h3>
      <button className="Section_Title_Link_Button" onClick={() => handleScroll(sectionId)}>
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
  )

}


