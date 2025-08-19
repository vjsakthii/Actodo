import Card from "../components/Card"
import Header from "../components/Header"
import Todocontainer from "../components/Todocontainer"
import { useLocation } from 'react-router-dom'

function Landing() {
    const data = useLocation()
    return (
        <div>
            
            <div className="bg-black p-16">


            <div className="bg-white p-10 border rounded-md">
                <Header name={data.state.user} />
                <div className="flex justify-between gap-7 my-5 flex-wrap">
                    <Card backgroundColor={"#8272DA"} title={"23"} subtitle={"Chennai"} />
                    <Card backgroundColor={"#FD6663"} title={"December"} subtitle={"15:02:33"} />
                    <Card backgroundColor={"#FCA201"} title={"Build Using"} subtitle={"React"} />
                </div>
                <Todocontainer />
            </div>
        </div>
        </div>
    )
}

export default Landing
