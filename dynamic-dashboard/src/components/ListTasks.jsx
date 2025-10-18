import React from "react";

{/* the taskName and completed properties from the props object that React passes to the component.*/}
const ListTasks = ({taskName, completed}) => { 

    let isComplete = completed;

    let displayTask;
    if(isComplete){
        displayTask = `${taskName} \u2705 `;
    } else{
        displayTask = `${taskName} \u274C`;
    }


    return (
        <div>
            {/* <ul className="task-list">Tasks: </ul> */}
            <ul>
            <li>{displayTask}</li>
            </ul>
    </div>)

}

export default ListTasks;