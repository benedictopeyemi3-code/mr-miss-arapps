import React, { useState } from 'react';
import { TiTicket } from "react-icons/ti";
import { TbBrandWhatsappFilled } from "react-icons/tb";
import { MdOutlinePayments } from "react-icons/md";

const LayerOne = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="layer-one">
            <p>LAGOS STATE UNIVERSITY</p>
            <h2>WHO WILL BE THE NEXT ?</h2>
            <h2 className="head-two">MR AND MISS LASU ARAPSS</h2>
            <p>An unforgettable celebration of confidence, Elegance, talent and personality</p>
<button onClick={() => setIsModalOpen(true)}>GET YOUR TICKET</button>
                {isModalOpen && (
                <div className="modal">
                    <div className="modal-content">
                        <h3> <TiTicket /> Get a Ticket</h3>
                        <div className="payment-btn-grp"> 
                            <button> <TbBrandWhatsappFilled /> Book Your Ticket via WhatsApp </button>
                            <button> <MdOutlinePayments /> Pay Directly on Website</button>
                            
                        <button className="close" onClick={() => setIsModalOpen(false)}>
                            Close
                        </button>
                        </div>
                        
                    </div>
        </div>
            )}
        </div>
        
    )}

const Nav = () => {
    return(
        <div className="navigation">
            <h3>ARAPSS MR & MISS</h3>

            <ul>
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Event Details</a>
            </ul>

            <button>Vote</button>
        </div>
    )
}

const ScreenOne = () => {
    return (
        <div className="screen-one">
            <Nav />
            <LayerOne />
        </div>
    )
}

export default ScreenOne