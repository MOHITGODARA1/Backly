import Navbar  from "./Components/navbar";  
import Herosection from "./Components/herosection";
function Landing(){
    return(
        <>
           <div className="flex h-screen flex-col overflow-hidden bg-[#061E29]">
                <Navbar />
                <Herosection />
           </div>
        </>
    )
}
export default Landing;