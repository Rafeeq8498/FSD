function List () {
    let arr=[3,4,6,4,3,53,4];
    return (
        <>
        {arr.map((e)=><h1>{e*5}</h1>)}
        </>
    )
}
export default List;