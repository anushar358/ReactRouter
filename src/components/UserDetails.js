import { useParams } from "react-router-dom";
export const UserDetails=()=>{
    const params=useParams();
    const userID =params.ID;
    return(
        <div>Details of user {userID}</div>
    )
}