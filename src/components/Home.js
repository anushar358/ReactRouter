import { useNavigate } from "react-router-dom";

export const Home = () => {
    const navigate=useNavigate();
    const handleClick=(e)=>{
        e.preventDefault();
        navigate("/ordersummary",{replace:true})
    }
    return (
        <>
            <div>Home Page</div>
            <button onClick={handleClick}>Place Order</button>
        </>

    )
}