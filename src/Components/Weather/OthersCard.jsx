
const OthersCard = ({name,value, unit, icon}) => {
  return (
    <>
    <div className="flex gap-2 items-start justify-start bg-[rgba(20,20,40,0.7)] min-w-40 rounded-2xl py-2 px-3">
        <div className="text-2xl mt-3">{icon}</div>
        <div className="text-2xl">
            <p>{name}</p>
            <p>{value} {unit}</p>
        </div>
    </div>
    </>
  )
}

export default OthersCard