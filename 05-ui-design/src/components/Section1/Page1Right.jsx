import React from "react";
import Card from "./Card";
const Page1Right = (props) => {
  return (
    <div id="right" className="w-2/3 h-full flex overflow-hidden flex-nowrap shrink-0 overflow-x-auto gap-x-4  p-4 ">
      {props.users.map( (elem,idx)=> {
        return(
          <div >
          <Card 
          key={idx}
          id={idx}
          img={elem.img}
          intro={elem.intro}
          tag={elem.tag}/>
          </div>
        );
      })}
    </div>
  );
};

export default Page1Right;
