import React from 'react'

const BlogChild = (props) => {

      let { image, date, month, title, content, time, type, name, like, comment } = props;

  return (
    <>
     <div className="card">
                <div className="img">
                  <img src={image} alt="" />
                </div>
                <div className="content">
                  <div className="date">
                    {date} <br /> {month}
                  </div>
                  <div className="ver-bar"></div>
                  <div className="text">
                    <div className="upper">
                      {title}
                    </div>
                    <div className="middle">
                     {content}
                    </div>
                    <div className="hor-bar"></div>
                    <div className="lower">
                      <ul className="left-ul">
                        <li>{time}/</li>
                        <li>{type} /</li>
                        <li>{name}</li>
                      </ul>
                      <ul className="right-ul">
                        <li>{like} /</li>
                        <li>{comment}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
    </>
  )
}

export default BlogChild