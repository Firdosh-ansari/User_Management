import UserItem from "./UserItem";

const UserList = ({ users, onUserClick, selectedId }) => {
  if (!users.length) return <p>No users found.</p>;

  return (
    <div className="user-list">
      {users.map(user => (
        <UserItem key={user.id} user={user} onClick={() => onUserClick(user)} selected={selectedId === user.id} />
      ))}
    </div>
  );
};

export default UserList;
