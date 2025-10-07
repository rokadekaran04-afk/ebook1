import { useState } from "react";
import Cardlist1 from "./Cardlist1";
import data from './data/db.json';
import Search from "./Search";

function App(){

    // const profile = data.products;
    const[profile,setProfile] = useState(data.products);

    const SearchUser = (username)=>{
        const data1 = data.products.filter((p)=>{
            return p.login.includes(username);
        })
        setProfile(data1);
        // console.log(username);
    }
    return (
        <>
        <h1>Githubcard</h1>
        <Search onSearch = {SearchUser}/>
        <Cardlist1 profile1 = {profile}/>

        </>
    )
}
export default App;      