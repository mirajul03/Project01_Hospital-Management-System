import React from 'react'
import { Banner } from '../components/Banner'
import HomeDoctor from '../components/HomeDoctor'
import Certification from '../components/Certification'
import { Testimonial } from '../components/Testimonial'

const Home = () => {
  return (
    <div>
      <Banner />
      < Certification />
      <HomeDoctor />
      <Testimonial />

    </div>
  )
}

export default Home;
