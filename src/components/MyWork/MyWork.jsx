import React from "react";
import './MyWork.css';
import mywork_data from '../../assets/mywork_data'
import arrow_icon from '../../assets/arrow_icon.svg'
import tictactoe from '../../assets/tictactoe.png';
import Gallery from "../Gallery/Gallery";

const MyWork = ()=> {






  
  return (
    <div id="work" className="mywork auto-show">
      <div className="mywork-title">
        <h1>My Works</h1>
      </div>
      <div className="mywork-container">
        <Gallery/>
      </div>
    </div> 

      
      
     

    
  )
}

export default MyWork