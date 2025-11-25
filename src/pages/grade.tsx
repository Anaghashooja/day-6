import type { useState } from "react";
import React from "react";
function identity<T>(value: T): T {
    return value;
}  // Generic Function

class Arraywrapper<T> {
    private items: T[] = [];

    constructor(initialItems: T[] = []) {
    this.items = initialItems;}

    add(item: T): void {
        this.items.push(item);
    }// Generic Method, only inside class to control add items to array ,cant be used outside class

    getitems(): T[] {
        return this.items;// Generic Method to get items from array
    }
}
type Grade = "A" | "B" | "C" | "D" | "F"; // union Type 
type Student = {
    id: number;
    name: string;
    grade: Grade;
};


function StudentForm() { // React Component
    const [students, setStudents] = React.useState<Student[]>([]);
    const [name, setName] = React.useState<string>("");
    const [grade, setGrade] = React.useState<Grade>("A");

    function handleSubmit(event: React.FormEvent) {// Form Submit Handler
        event.preventDefault();

        const newStudent = identity<Student>({
            id: students.length + 1,
            name,
            grade,                                //   create new student
        });
        const wrapper = new Arraywrapper<Student>([...students]);// create instance of Arraywrapper class
        wrapper.add(newStudent);
    


        setStudents(wrapper.getitems());// add new student to students array
        setName("");
        setGrade("A");
    }
    return (<><div className="card" style={{width: "30rem", display: "block", margin: "auto", padding: "10px", marginTop: "100px", boxShadow: "0 4px 8px 0 rgba(0, 0, 0, 0.2)", borderRadius: "10px",backgroundColor: "#f8f9fa"}}>
        <h1>Student Grade Form</h1>
        <form onSubmit={handleSubmit}>
            <div  className="mb-3">
                <label />
                Name: <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required></input>
            </div>
            <div>
                <label />    grade: <select className="form-select form-select-sm mb-3"value={grade} onChange={(e) => setGrade(e.target.value as Grade)}>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                    <option value="F">F</option>
                </select>
            </div>
            <button type="submit" className="btn btn-dark" data-bs-toggle="button" autoSave="off"> Add Student</button>
        </form>
        <h2>Student List</h2>
        <ol>
             
            {students.map((student) => (
                
                <li key={student.id}>
                   
                    {student.name} - Grade: {student.grade}
                </li>
            ))}
        </ol>
    </div>

    </>)
}
export default StudentForm;



