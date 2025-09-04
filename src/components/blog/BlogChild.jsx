import React, { useState } from "react";

const BlogChild = (props) => {
  let { image, number, title, content, answer, size } =
    props;

    const [isExpanded, setIsExpanded] = useState(false);


  return (
    <>
      <div className="card">
        <div className="img">
          <img  className={size} src={image} alt="" />
        </div>
        <div className="content">
          <div className="date">
            {number} <br /> Blog
          </div>
          <div className="ver-bar"></div>
          <div className="text">
            <div className="upper">{title}</div>
            <div className="middle">{content}</div>
            <div className="hor-bar"></div>
            { isExpanded  && <div className="answer">{answer}</div>}
            <div className="lower">
              <ul className="left-ul">
                { size==="small" && <button onClick={()=>{setIsExpanded(!isExpanded)}}>
                  {!isExpanded ? "Read more" : "Show less"}
                </button>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogChild;
