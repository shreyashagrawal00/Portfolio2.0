import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My <span>Education</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Xth (High School)</h4>
                <h5>KMPS School, Mathura</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Completed High School with 91%. Developed a strong interest in computer science and technology.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>XIIth (Intermediate)</h4>
                <h5>KMPS School, Mathura</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Completed Intermediate with 75%. Focused on PCM and prepared for B.Tech in Computer Science.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>GLA University, Mathura</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently pursuing a Bachelor of Technology in Computer Science. Maintaining a GPA of 7.5/10 and actively building full-stack projects.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
