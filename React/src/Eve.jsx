function Eve () {
    function respondclick(){
        alert("Welcome to react")
    }
    return (
        <>
        <h1>Event Handling in React</h1>
        <button onClick ={respondclick}>Click Me</button>
        <button onClick={()=>alert("second button clicked")}>second button</button>
        </>
    )
}
export default Eve;