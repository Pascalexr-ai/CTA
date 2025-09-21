import '../Home.css'
import { Link,useNavigate } from 'react-router-dom';
const Offer = ()=>{
    const Navigate = useNavigate();
     const handleContact =(i)=>{
        i.preventDefault();
        Navigate('/Contact');
     }   
    return(
        <>
        <div className="Offer">
            <h2 >Ready To Transform Your Website</h2>
            <p>Let's build something modern,fast and unique for you today</p>
            <button onClick={handleContact} className='Get-Started'>Contact Me</button>
        </div>
        </>
    )
}
export default Offer;