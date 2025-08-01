import {Link, Outlet,useSearchParams} from "react-router-dom"
export const Users =()=>{
    const [searchParams,setSearchParams]=useSearchParams();
    const showActiveUsers=searchParams.get('filter')==='active'
    return(
        <>
        <nav>
            <Link to="userID">User 1</Link>
            <Link to="userID">User 2</Link>
            <Link to="userID">User 3</Link>
            <Outlet/>
            </nav>
            <div>
             <button onClick={()=>setSearchParams({filter:"active"})}>Active Users</button>
             <button onClick={()=>setSearchParams({})}>Reset Filter</button>
            </div>
            {showActiveUsers ?(<h2>Showing active users</h2>):(<h2>Showing all users</h2>)}
            </>
    )
}