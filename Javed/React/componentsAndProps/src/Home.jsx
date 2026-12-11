import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Card from './components/Card'

const Home = () => {
    return (
        <div>
            <Navbar />
            <div className="cards">
                <Card title="Java"/>
                <Card title="Python"/>
                <Card title="JavaScript"/>
                <Card title="C#"/>
            </div>
            <Footer />
        </div>
    )
}

export default Home
