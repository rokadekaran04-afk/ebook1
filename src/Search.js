import { useRef, useState } from "react";

function Search(props){

    // const username = useRef();
    const [username,setUsername] = useState('pranit');

    const onSubmithandler = (event)=>{
        event.preventDefault();
        // console.log(username.current.value);  
        console.log(username);
        props.onSearch(username);
    }

    const onchangehandler = (event)=>{
        setUsername(event.target.value);
        // console.log(event.target.value);
        // console.log(username);
    }
    return(
        <>
        <form onSubmit={onSubmithandler}>
            {/* <input type="text" className="form-control" ref={username}/> */}
            <input type="text" 
            value={username}
            onChange={onchangehandler}/>
            <button className="btn btn-success">Search </button>
        </form>
        </>
    )
}
export default Search;