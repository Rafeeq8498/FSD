import { useState } from "react";

function student() {
    var [sname, setSName] = useState("");
    var [smarks, setSMarks] = useState("0");
    var [scity, setSCity] = useState("");
    var [students, setStudent] = useState([]);

    var addStudent = (e) => {
        e.preventDefault();
        const newStudent = {
            sname, smarks, scity
        }
        setSName("")
        setSCity("")
        setSMarks("")
        setStudent([...students, newStudent]);
        console.log([...students, newStudent])
    }
    return (
        <>
            <div className="row">
                <div className="col-md-4">
                    <form action="" onSubmit={addStudent}>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">student Name</label>
                            <input type="text" name="" id="" value={sname} onChange={(e) => setSName(e.target.value)} required className="form-control" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">student Marks</label>
                            <input type="text" name="" id="" value={smarks} onChange={(e) => setSMarks(e.target.value)} required className="form-control" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">student city</label>
                            <input type="text" name="" id="" value={scity} onChange={(e) => setSCity(e.target.value)} required className="form-control" />
                        </div>
                        <div className="form-group">
                            <button type="submit" className="btn btn-success">Register Student</button>
                        </div>
                    </form>

                </div>
                <div className="col-md-6">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Student Name</th>
                                <th>student city</th>
                                <th>student Marks</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                students?.map((s, ind) => (
                                    
                                    <tr key={ind}>
                                        <td>{s.sname}</td>
                                        <td>{s.scity}</td>
                                        <td>{s.smarks}</td>

                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
            </div> 
        </>
    )

}
export default student;