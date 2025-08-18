export default function CareerCard({
  logoimg,
  backgroundimg,
  companyname,
  companyperiod,
  companyroles,
  companyworks
}) {

  return (
    <div className="Career_company">
      <div className="Career_company_logo">
        <div className="Career_company_logo-wrapper">
          <img alt="Company Logo" src={logoimg}></img>
        </div>
      </div>
      <div className="Career_company_background">
        <div className="Career_company_background-wrapper">
          <img alt="Company Memorial" src={backgroundimg}></img>
        </div>
      </div>
      <div className="Career_company_details">
        <h4 className="Career_company_name">{companyname}</h4>
        <p className="Career_company_period">{companyperiod}</p>
        <div className="Career_company_roles">
          {companyroles.map((role, index) => (
            <div key={index} className="Career_company_role">{role}</div>
          ))}
        </div>
        <div className="Career_company_works">
          {companyworks.map((work, index) => (
            <div key={index} className="Career_company_work">
              <h3 className="Career_work_title">{work.title}</h3>
              <div className="Career_work_period">{work.period}</div>
              <div className="Career_work_description">{work.description}</div>
            </div>
          ))}
        </div>

      </div>
    </div>


  )

}