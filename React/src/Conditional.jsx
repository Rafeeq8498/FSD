function conditional () {
    let a=15;
    return (
        <>
        {a%2 ==0 ? <h1>Even</h1>:<h1>odd</h1>}
        </>
    )
}
export default conditional;