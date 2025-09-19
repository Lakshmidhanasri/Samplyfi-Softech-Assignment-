import React from "react";

function UserCard({ user }) {
  return (
    <div className="card shadow-sm mb-3 w-100 p-3  ">
      <div className="d-flex align-items-center">
        {/* Avatar */}
        <img
          src={`https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}`}
          alt="avatar"
          style={{
            height: "150px",
            width: "150px",
            objectFit: "cover",
                
            marginRight: "20px",
          }}
        />

        {/* User details */}
        <div className="p-3">
          <h3 className="card-title mb-2 fw-bold "  >{user.name}</h3>
          <p className="mb-1"><strong>Email:</strong> {user.email}</p>
          <p className="mb-1"><strong>Phone:</strong> {user.phone}</p>
          <p className="mb-1">
            <strong>Website:</strong>{" "}
            <a href={`https://${user.website}`} target="_blank" rel="noreferrer">
              {user.website}
            </a>
          </p>
          <p className="mb-1"><strong>Company:</strong> {user.company.name}</p>
          <p className="mb-0">
            <strong>Address:</strong> {user.address.street}, {user.address.city}
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
