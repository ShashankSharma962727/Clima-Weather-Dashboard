import locationErr from '../../assets/Location-not-found/LocationError.webp'


const LocationNotFound = () => {
  return (
    <>
    <div className='w-full h-full flex flex-col items-center justify-center'>
        <img src={locationErr} alt="Error" />
        <p className='text-[#cfd7df] text-3xl'>Location Not Found!</p>
    </div>
    </>
  )
}

export default LocationNotFound