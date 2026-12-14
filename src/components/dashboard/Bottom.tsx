import LeftSide from "./bottom/LeftSide"
import RIghtSide from "./bottom/RIghtSide"

const Bottom = () => {
    return (
        <div className="flex items-center gap-2 p-5 ">
            <LeftSide />
            <RIghtSide />
        </div>
    )
}

export default Bottom
