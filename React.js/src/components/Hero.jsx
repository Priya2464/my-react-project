import React from 'react'
function Hero(){
    return(
        <section className='py-16 bg-gray-100'>
            <div className='text-center'>
                <h1 className='text-4xl mx-auto text-center font-bold'>Welcome to Blog<span className='text-blue-500'>Verse</span></h1>
                <br></br>
                <p className='text-gray-700 mb-6'>Explorer blogs on technology, programming, lifestyle, business,and many more topic.Learn something new every day</p>
                <button className='bg-blue-600 hover:bg-blue-950 text-white px-4 py-2 rounded-md'>Explore Blogs</button>
            </div>
        </section>
    )
}
export default Hero
