import { useState } from "react"

const AddTodoForm = (props) => {

    const activityArr =props.activityArr
    const setactivityArr =props.setactivityArr
    const [newactivity,setnewactivity] = useState("")

    function handlechange(evt){
        setnewactivity(evt.target.value)
    }

    function addactivity(){
        setactivityArr([...activityArr,{id:activityArr.length+1,activity:newactivity}])
        setnewactivity("")
    }

    return (
        <>
            <div className="flex flex-col gap-3">
                <h1 className="text-2xl font-medium">Manage Activities</h1>
                <div>
                    <input value={newactivity} onChange={handlechange} type="text" className="border border-black p-1" placeholder="Next Activity ?" />
                    <button onClick={addactivity} className="border border-black p-1 bg-black text-white">Add</button>
                </div>
            </div>
        </>
    )
}

export default AddTodoForm