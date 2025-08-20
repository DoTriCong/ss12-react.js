import TableHeader from './TableHeader';
import TableRow from './TableRow';

const Table = () => {
  const users = [
    {
      name: 'Malcolm Lockyer',
      dob: '21/03/1961',
      gender: 'Nam',
      address: 'New York',
    },
    {
      name: 'Maria',
      dob: '11/02/1990',
      gender: 'Nữ',
      address: 'London',
    },
  ];

  return (
    <table border={1} cellPadding={10} style={{ width: '100%', borderCollapse: 'collapse' }}>
      <TableHeader />
      <tbody>
        {users.map((user, idx) => (
          <TableRow
            key={idx}
            index={idx + 1}
            name={user.name}
            dob={user.dob}
            gender={user.gender}
            address={user.address}
          />
        ))}
      </tbody>
    </table>
  );
};

export default Table;
