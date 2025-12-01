import { CircleLoader } from "react-spinners";

const override = {
        display: "block",
        margin: "0 auto",
        borderColor: "red",
    };

const Spinner = ({color = 'blue', size = '150'}) => {
    return (
        <div className="spinner-container">
            <CircleLoader 
            color={color}
            size={size}
            cssOverride={override} 
            aria-label="Loading..."
            />
        </div>
    )
}

export default Spinner;