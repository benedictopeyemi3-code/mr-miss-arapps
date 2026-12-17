// import { Link } from 'react-router-dom';
// const Nav = () => {
//     return(
//         <div className="navigation">
//             <h3>ARAPSS MR & MISS</h3>
import { FaCrown } from "react-icons/fa";

import { Link } from "react-router-dom"

//             <ul>
//                 <a href="">Home</a>
//                 <a href="">About</a>
//                 <a href="">Event Details</a>
//             </ul>

//           <Link to="/Contestant">  <button>Vote</button> </Link>
//         </div>
//     )
// }

// const EventComponent = () => {
//     return (
//         <div className="event-details">
//             <h4>Lagos State University Presents</h4>
//             <h2>MR AND MISS </h2>
//             <h1>ARAPSS LASU</h1>
//             <p>An unforgettable experience of Confidence, Elegance, talent and personality</p>

// <div className="detailing-grp">
// <div>
//     <h5>Event Information</h5>
//     <p>Date: TBA</p>
//     <p>Time: TBA</p>
//     <p>Venue: TBA</p>
// </div>
// <div className='detailing-grp-two'>
//     <h5>Event Focus</h5>
//     <p>Theme: Beauty & Modesty</p>
//     <p>Organizers: The exceptional administrator from the office of social director(Realola)</p>
// </div>
// </div>

// <About />
// <Vote />
//         </div>
//     )
// }

// const About = () => {
// return (
//     <div className="about">
//         <div className="about-one">
//             <h5>About The Event</h5>
//             <h3>MORE THAN A CROWN</h3>
//             <p>The grand pagent and Cultural Celebration</p>
//             <button>Get Directions</button>

//         </div>
//         <div className="about-two">
//             {/* <h5>Event Highlight</h5> */}
//         </div>
//     </div>
// )
// }

// const Vote = () => {
//     return (
//         <div className="vote-one">
//         <h3>Ready to make your choice</h3> 
//         <Link to="/Contestant"><button>Vote For Your Favourite</button></Link>
//         </div>
//     )
// }


// const EventOverall = () => {
//     return(

// <div className="event">
//     <Nav />
//     <EventComponent />
//     <p></p>
// </div>
//     )
// }

// export default EventOverall
const Nav = () => {
    return(
        <div className="navigation">
            <h3><FaCrown /></h3>

            <ul>
                <a href="">Home</a>
                <a href="">About</a>
                <Link to="/EventOverall">Event Details</Link>
            </ul>

           <Link to="/Contestant"><button>Vote</button></Link>
        </div>
    )
}
const EventPoster = () => {
    return (
        <div className="event-poster">
<img className="img-one" src={"/poster.png"} alt="" />
<img className="img-two" src={"/poster-two.jpg"} alt="" />

        </div>
    )
}

const EventNote = () => {
    return (
        <div className="event-note">

                <div className="event-note-one">
                    <h5>Event Information</h5>
                    <p>Date: 17th Dec</p>
                    <p>Time: 10:00</p>
                    <p>Venue: Theatre Art Auditorium</p>
                </div>
                <div className='event-note-two'>
                    <h5>Event Focus</h5>
                    <p>Theme: Beauty & Modesty</p>
                    <p>Organizers: The exceptional administrator from the office of social director(Realola)</p>
                </div>
                <Link to="/Contestant" ><button>Vote Your Favourite</button> </Link>
                <a href=""><button className="btn-note-two">Make more enquiry about Event</button></a>    
        </div>
    )
}

const EventGeneral = () => {
    return (
        <div className="event-general">
            <EventPoster />
            <EventNote />
        </div>
    )
}



export default EventGeneral