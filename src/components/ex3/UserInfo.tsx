import { Component } from 'react'

type User = {
  fullName: string
  gender: string
  birthDate: string
  email: string
  address: string
}

export default class UserInfo extends Component {
  user: User = {
    fullName: 'Nguyễn Văn A',
    gender: 'Nam',
    birthDate: '06/03/2024',
    email: 'nva@gmail.com',
    address: 'Thanh Xuân, Hà Nội'
  }

  render() {
    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <ul>
          <li>Họ và tên: {this.user.fullName}</li>
          <li>Giới tính: {this.user.gender}</li>
          <li>Ngày sinh: {this.user.birthDate}</li>
          <li>Email: {this.user.email}</li>
          <li>Địa chỉ: {this.user.address}</li>
        </ul>
      </div>
    )
  }
}
