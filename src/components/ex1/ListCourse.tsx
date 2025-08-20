import { Component } from 'react'

export default class ListCourse extends Component {
  render() {
    const courses = ["HTML", "CSS", "JavaScript", "ReactJS"];

    return (
      <div >
        <h1 >Danh sách khóa học</h1>
        <ol>
          {courses.map((course, index) => (
            <li key={index}>{course}</li>
          ))}
        </ol>
      </div>
    );
  }
}