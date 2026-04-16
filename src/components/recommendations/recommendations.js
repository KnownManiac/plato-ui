import React from "react";
import "./recommendations.css";

const Recommendations = ({ optionsProp, triggerNewTopicProp, backgroundUrlsProp }) => {
    return (
        <div className="recommendations-container">
          {optionsProp.map((topic, index) => (
            <div
              key={index}
              className="recommendation-item"
              style={{ backgroundImage: `url(${backgroundUrlsProp[index]})`, backgroundSize: "cover", backgroundPosition: "center" }}
              onClick={() => triggerNewTopicProp(topic)}
            >
              <div className="overlay">{topic}</div>
            </div>
          ))}
        </div>
      );
};

export default Recommendations;