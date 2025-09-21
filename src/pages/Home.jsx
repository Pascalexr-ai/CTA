import Navbar from "../components/Navbar";
import Features from "../components/Features";
import ClientReviews from "../components/ClientReviews";
import Offer from "../components/Offer";
import '../Home.css'
function Home (){
    return(
        <>
            <Navbar/>
            <Features/>
            <ClientReviews/>
            <Offer/>

        </>
    )
}
export default Home;