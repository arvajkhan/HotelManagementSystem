
import React, { useEffect, useState } from 'react'
import HotelCard from './HotelCard'
import Title from './Title'
import { useAppContext } from '../context/AppContext'
import { useUser } from "@clerk/react"

const RecommendedHotels = () => {

    const { rooms, searchedCities } = useAppContext();
    const { isSignedIn, isLoaded } = useUser();

    const [recommended, setRecommended] = useState([]);

    useEffect(() => {

        if (!isLoaded || !isSignedIn) {
            setRecommended([]);
            return;
        }

        const filteredHotels = (rooms || []).filter(room =>
            room.hotel &&
            Array.isArray(searchedCities) &&
            searchedCities.includes(room.hotel.city)
        );

        // Remove duplicate hotels
        const uniqueHotels = filteredHotels.filter((room, index, self) =>
            index === self.findIndex(item =>
                item.hotel._id === room.hotel._id
            )
        );

        // Show latest rooms if no searched city matches
        setRecommended(
            uniqueHotels.length > 0
                ? uniqueHotels
                : (rooms || []).filter(room => room.hotel).slice(0, 4)
        );

    }, [rooms, searchedCities, isSignedIn, isLoaded]);

    // Hide Recommended Hotels when logged out
    if (!isLoaded || !isSignedIn) return null;

    return (
        <div className='flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20'>

            <Title
                title='Recommended Hotels'
                subTitle='Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences.'
            />

            <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>
                {recommended.slice(0, 4).map((room, index) => (
                    <HotelCard key={room._id} room={room} index={index} />
                ))}
            </div>

        </div>
    )
}

export default RecommendedHotels
