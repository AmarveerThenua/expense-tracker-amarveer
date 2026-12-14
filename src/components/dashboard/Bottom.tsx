
import LeftSide from "./bottom/LeftSide"
import RIghtSide from "./bottom/RIghtSide"

const Bottom = () => {
    return (
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(300px,0.38fr)] gap-4 p-2 sm:p-5 w-full min-w-0">
            <LeftSide />
            <RIghtSide />
        </div>
    )
}

export default Bottom
