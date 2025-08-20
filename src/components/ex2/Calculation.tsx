import { Component } from 'react'

export default class Calculation extends Component {
  add = (a: number, b: number) => a + b
  subtract = (a: number, b: number) => a - b
  multiply = (a: number, b: number) => a * b
  divide = (a: number, b: number) => a / b

  render() {
    const a = 10
    const b = 10

    return (
      <div>
        <h2>Danh sách kết quả</h2>
        <ul>
          <li>{`${a} + ${b} = ${this.add(a, b)}`}</li>
          <li>{`${a} - ${b} = ${this.subtract(a, b)}`}</li>
          <li>{`${a} * ${b} = ${this.multiply(a, b)}`}</li>
          <li>{`${a} / ${b} = ${this.divide(a, b)}`}</li>
        </ul>
      </div>
    )
  }
}
