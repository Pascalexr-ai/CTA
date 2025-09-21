import '../Home.css'
const ContactForm = ()=>{
    const Message = ()=>{
        alert('Message sent')
    }
       
    
    
    return(
        <div className='Contact'>
            <form action="">
                <label className='Labels' htmlFor="text">Name</label>
            <input className='Contact-input' type="text" placeholder="John Pass" required />
            <label className='Labels' htmlFor="email">Email</label>
            <input className='Contact-input' type="email" placeholder="johnPass@gmail.com" />
            <label className='Labels' htmlFor="Message"></label>
            <input className='Contact-message' type="text" name="Message" placeholder="Type here...."/>
            <button className='Contact-button' onClick={Message}>Submit</button>
            </form>
        </div>
    )

}
export default ContactForm