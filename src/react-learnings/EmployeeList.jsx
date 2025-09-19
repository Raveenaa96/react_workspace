import { Component,Fragment } from "react";

export class EmployeeList extends Component {
        constructor() {
        super();
        this.state = {
            employees:[
                {
                    empid: 101,
                    empName: "Mahi",
                    desigination: "Web Developer",
                    experience: "15 Years",
                    location: "Chennai",
                },
                {
                    empid: 102,
                    empName: "Alan",
                    desigination: "UI Developer",
                    experience: "6 Years",
                    location: "Hyderabad",
                },
                {
                    empid: 103,
                    empName: "Parkavi",
                    desigination: "UI Designer",
                    experience: "2 Years",
                    location: "Chennai",
                },
                {
                    empid: 104,
                    empName: "Azmaan",
                    desigination: "Software Developer",
                    experience: "3 Years",
                    location: "Bangalore",
                },
                {
                    empid: 105,
                    empName: "Rithvik",
                    desigination: "IT Support",
                    experience: "9 Years",
                    location: "Chennai",
                },
                {
                    empid: 106,
                    empName: "Inaya",
                    desigination: "Software Developer",
                    experience: "7 Years",
                    location: "Bangalore",
                },
                {
                    empid: 107,
                    empName: "shivani",
                    desigination: "FullStack Developer",
                    experience: "8 Years",
                    location: "Noida",
                },
                {
                    empid: 108,
                    empName: "Santhosh",
                    desigination: "BackEnd Developer",
                    experience: "13 Years",
                    location: "Delhi",
                }
            ]
        }
    }

    render() {
        return(
            <div>
                <h1 style={{textAlign: "center"}}> Employees List </h1>
                <div style={{display: "flex", justifyContent: "center"}}>
                    <table border = {2} cellPadding="10" cellSpacing="0">
                    <thead>
                        <tr style={{backgroundColor: "#bab4b4", textTransform: "uppercase"}}>
                        <th>Emp ID</th>
                        <th>Emp Name</th>
                        <th>Desigination</th>
                        <th>Experience</th>
                        <th>location</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.employees.length != 0 ? (
                        this.state.employees.map((value, index) => {
                            const { empid, empName, desigination, experience, location } = value;
                            return (
                            <Fragment key={index}>
                                <tr>
                                <td>{empid}</td>
                                <td>{empName}</td>
                                <td>{desigination}</td>
                                <td>{experience}</td>
                                <td>{location}</td>
                                </tr>
                            </Fragment>
                            );
                        })
                        ) : (
                        <tr>
                            <td>No records Found</td>
                        </tr>
                        )}
                    </tbody>
                    </table>
                </div>
            </div>
        )
    }
}