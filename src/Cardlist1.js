import Card from "./Card";

function Cardlist1(props){

    
    const profile = props.profile1;
    return(
        <>
        <p> Cardlist </p>
        {/* <Card {...profile[0]}/>
        <Card {...profile[1]}/>
        <Card {...profile[2]}/>
        <Card {...profile[3]}/>
        <Card {...profile[4]}/>
        <Card {...profile[5]}/>
        <Card {...profile[6]}/>
        <Card {...profile[7]}/>
        <Card {...profile[8]}/>
        <Card {...profile[9]}/> */}
        {
            profile.map((profile1,ind) =>{
                return (<Card {...profile1} key={ind} />)
            })
        }
        </>
    )
}
export default Cardlist1 ;