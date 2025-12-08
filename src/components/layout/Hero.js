import Image from 'next/image';
import React from 'react';
import Right from '../icons/Right';

function Hero() {
    return (
        <section className='hero mt-8'>
            <div className='py-16'>
            <h1 className='text-4xl font-semibold leading-normal'>
                    Everything is efficiently delivered to your&nbsp;
                    <span className='text-primary'>Doorstep</span>
            </h1>
            <p className='my-6 text-gray-500 text-sm'>
                Doorstep Foods is your go-to platform for ordering delicious meals from your favorite local restaurants. Experience the convenience of having a wide variety of cuisines delivered right to your doorstep, all with just a few clicks.
                </p>

                <div className='flex gap-4 text-sm'>
                <button className='flex justify-center uppercase  gap-2 text-white bg-primary px-4 py-2 rounded-full items-center'>
                        Order Now
                        <Right/>
                </button>
                
                <button className='flex gap-2 py-2 text-gray-600 font-semibold items-center'>
                        Learn More
                        <Right/>
                    </button>
                    </div>
            </div>
            
            
            <div className=' relative'>
               <Image src={'/pizza.png'} layout='fill' objectFit='contain' alt={ 'pizza'} />
            </div>    
        </section>
    );
}

export default Hero;