import React from 'react';


import { meal } from "../../constants";

const Intro = () => (
  <video 
        src={meal}
        type="video/mp4"
        loop
        controls={false}
        muted
      />
);

export default Intro;
