import React from 'react'
import Navbar from './compnents/Navbar'
import Footer from './compnents/Footer'
import Card from './compnents/Card'
import "./style.css"

const Home = () => {
    return (
        <div>
            <Navbar />
            <h1>HOme</h1>
            <div className="cards">
                <Card />
                <Card />
                <Card />
            </div>
            <Footer />
        </div>
    )
}

export default Home
