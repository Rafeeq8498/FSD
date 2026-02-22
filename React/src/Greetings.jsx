import './Greetings.css'
const Greetings=(props) => {
    const styleObj1= {
        color: 'red',
        backgroundColor:'powderblue'
    }
    return (
        <>
        <h2 style={styleObj1}>{props.course} worth RS:{props.fee}</h2>
        </>
    )
}
export default Greetings;