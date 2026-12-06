import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Nav = () => {
    return (
        <div className="navigation">
            <h3>ARAPSS MR & MISS</h3>

            <ul>
                <a href="">Home</a>
                <a href="">About</a>
                <Link to="/EventOverall">Event Details</Link>
            </ul>

            <Link to="/Contestant"><button>Vote</button></Link>
        </div>
    )
}


const PaymentLayOut = () => {
    return (
        <div className='payment-section'>
            <h2>MR & MISS ARAPSS <span>LASU</span></h2>
            <h4>Payment Details</h4>
            <div className='payment-details'>
            <h3>Official Payment Account</h3>

                <p>Bank</p>
                <h5>Sterling Bank</h5>
                <p>Account Name</p>
                <h5>Waris Olasunmade</h5>
                <p>Account Number</p>
                <h5>0136508729</h5>
            </div>
            <div className='payment-info'>
                <span>
                    <h5>01. Make Transfer</h5>
                    <p>Transfer the sum of 1000k to the bank details above for your ticket</p>
                </span>
                <span>
                    <h5>02. Save Reciept</h5>
                    <p>Take a screenshot of your succesful Transaction</p>
                </span>
                <span>
                    <h5>03. Confirm</h5>
                    <p>Upload the reciept to the admin below to complete your payment</p>
                </span>
            </div>
            <a href="https://wa.link/ejb0u0"><button >Confirm Payment On Whatsapp</button></a>
        </div>
    )
}

const Payment = () => {
    return (
        <div className="payment">
            <Nav />
            <PaymentLayOut />
        </div>
    )
}



export default Payment