import React, { useRef, useEffect } from "react";
import { images, meal } from "../../constants";
import { SubHeading } from "../../components";
import "./Chef.css";

const Chef = () => {
  const vidRef = useRef(null);

  useEffect(() => {
    if (vidRef.current) {
      vidRef.current.play();
    }
  }, []);

  return (
    <>
      
      <div className="app__bg app__wrapper section__padding">
        <div className="app__wrapper_img app__wrapper_img-reverse">
          <img src={images.chef} alt="chef" className="chef__image" />
        </div>

        <div className="app__wrapper_info">
          <SubHeading title="Chef's Word" />
          <h1 className="headtext__cormorant">What we believe in</h1>

          <div className="app__chef-content">
            <div className="app__chef-content_quote">
              <img src={images.quote} alt="quote" />
              <p className="p__opensans">
                Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit Auctor Sit.
              </p>
            </div>
            <p className="p__opensans">
              Auctor Sit Iaculis In Arcu. Vulputate Nulla Lobortis Mauris Eget Sit.
              Nulla Scelerisque Scelerisque Congue Ac Consequat, Aliquam Molestie
              Lectus Eu. Congue Iaculis Integer Curabitur Semper Sit Nunc.
            </p>
          </div>

          <div className="app__chef-sign">
            <p>Kevin Luo</p>
            <p className="p__opensans">Chef & Founder</p>
            <img src={images.sign} alt="sign" />
          </div>
        </div>
      </div>

    
      <div className="app__chef-video-section">
        <video
          ref={vidRef}
          src={meal}
          type="video/mp4"
          autoPlay
          loop
          muted
          playsInline
          className="chef__video"
        />
      </div>
    </>
  );
};

export default Chef;
