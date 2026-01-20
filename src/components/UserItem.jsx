const UserItem = ({ user, onClick, selected }) => {
  return (
    <div className={"user-card" + (selected ? " selected" : "")} onClick={onClick} tabIndex={0}>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>City: {user.address?.city || "N/A"}</p>
      <p>Company: {user.company?.name || "N/A"}</p>
    </div>
  );
};

export default UserItem;
