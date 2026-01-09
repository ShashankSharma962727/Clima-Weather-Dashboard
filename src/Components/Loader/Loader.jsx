import logo from '/logo.png'

const Loader = () => {
  return (
    <>
    <div className='mt-55 flex items-center justify-center'>
        <img src={logo} alt="Loading..." className='w-40'/>
    </div>    
    </>
  )
}

export default Loader