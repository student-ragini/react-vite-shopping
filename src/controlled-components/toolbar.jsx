import React from "react";

export class Toolbar extends React.Component
{
      constructor(){
          super();
      }
      render(){
         return(
            <div className="btn-toolbar bg-danger">
                <button className="btn btn-danger">{this.props.brandName}</button>    
                {
                    this.props.menuItems.map(item=> <button className="btn btn-danger" key={item}>{item}</button>)
                }
            </div>
         )
      }
}