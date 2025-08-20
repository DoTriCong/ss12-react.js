type Props = {
  index: number;
  name: string;
  dob: string;
  gender: string;
  address: string;
};

const TableRow = ({ index, name, dob, gender, address }: Props) => {
  return (
    <tr>
      <td>{index}</td>
      <td>{name}</td>
      <td>{dob}</td>
      <td>{gender}</td>
      <td>{address}</td>
      <td>
        <button>Sửa</button>
        <button>Xóa</button>
      </td>
    </tr>
  );
};

export default TableRow;
