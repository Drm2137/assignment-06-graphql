import React, { useEffect, useState } from "react";
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  gql,
} from "@apollo/client";
import { ApolloProvider, useQuery, useMutation } from "@apollo/client/react";

// 1. Apollo Client setup
const client = new ApolloClient({
  link: new HttpLink({ uri: "https://graphqlzero.almansi.me/api" }),
  cache: new InMemoryCache(),
});

// 2. GraphQL query – get first 5 users
const GET_USERS = gql`
  query GetUsers {
    users(options: { paginate: { page: 1, limit: 5 } }) {
      data {
        id
        name
        email
      }
    }
  }
`;

// 3. Mutation – update user name
const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $name: String!) {
    updateUser(id: $id, input: { name: $name }) {
      id
      name
      email
    }
  }
`;

// 4. Mutation – delete user
const DELETE_USER = gql`
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`;

// 5. Users component – handles query + UI updates
function Users() {
  const { loading, error, data } = useQuery(GET_USERS);
  const [users, setUsers] = useState([]);

  const [updateUser, { loading: updating }] = useMutation(UPDATE_USER);
  const [deleteUser, { loading: deleting }] = useMutation(DELETE_USER);

  useEffect(() => {
    if (data?.users?.data) {
      setUsers(data.users.data);
    }
  }, [data]);

  const handleUpdate = (id) => {
    const newName = window.prompt("Enter new name:", "Updated Name");
    if (!newName) return;

    updateUser({
      variables: { id, name: newName },
    }).then(() => {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === id ? { ...user, name: newName } : user
        )
      );
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this user?")) return;

    deleteUser({
      variables: { id },
    }).then(() => {
      setUsers((prev) => prev.filter((user) => user.id !== id));
    });
  };

  if (loading && users.length === 0) return <p>Loading users...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3
        style={{
          color: "#bb86fc",
          textShadow: "0 0 10px rgba(150, 120, 255, 0.4)",
          marginBottom: "20px",
        }}
      >
        User List (GraphQL Query + Update + Delete)
      </h3>

      {updating && <p>Updating user...</p>}
      {deleting && <p>Deleting user...</p>}

      <ul
        style={{
          listStyle: "none",
          paddingLeft: 0,
          marginTop: "10px",
        }}
      >
        {users.map((user) => (
          <li
            key={user.id}
            style={{
              marginBottom: "16px",
              padding: "18px",
              borderRadius: "14px",
              background: "rgba(35, 35, 45, 0.75)",
              border: "1px solid rgba(120, 100, 255, 0.25)",
              backdropFilter: "blur(6px)",
              boxShadow: "0 4px 20px rgba(120, 100, 255, 0.15)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.boxShadow =
                "0 6px 28px rgba(150, 130, 255, 0.28)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0px)";
              e.currentTarget.style.boxShadow =
                "0 4px 20px rgba(120, 100, 255, 0.15)";
            }}
          >
            <strong style={{ fontSize: "1.1rem" }}>{user.name}</strong>
            <p style={{ margin: "4px 0 10px", opacity: 0.85 }}>{user.email}</p>

            <div style={{ marginTop: "8px" }}>
              {/* Update Button */}
              <button
                onClick={() => handleUpdate(user.id)}
                style={{
                  marginRight: "10px",
                  padding: "8px 14px",
                  background: "linear-gradient(90deg, #6d5dfc, #8f7bff)",
                  border: "none",
                  borderRadius: "8px",
                  color: "white",
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 0 12px rgba(120, 100, 255, 0.4)",
                  transition: "opacity 0.2s ease",
                }}
                onMouseEnter={(e) => (e.target.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.target.style.opacity = "1")}
              >
                Update Name
              </button>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(user.id)}
                style={{
                  padding: "8px 14px",
                  background: "linear-gradient(90deg, #ff4f70, #ff6b88)",
                  border: "none",
                  borderRadius: "8px",
                  color: "white",
                  fontWeight: "600",
                  cursor: "pointer",
                  boxShadow: "0 0 12px rgba(255, 80, 120, 0.4)",
                  transition: "opacity 0.2s ease",
                }}
                onMouseEnter={(e) => (e.target.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.target.style.opacity = "1")}
              >
                Delete User
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 6. Wrap Users with ApolloProvider so useQuery/useMutation work
function GraphQLDemo() {
  return (
    <ApolloProvider client={client}>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h2
          style={{
            color: "#bb86fc",
            textAlign: "center",
            textShadow: "0 0 10px rgba(150,120,255,0.5)",
          }}
        >
          GraphQL + Apollo: Query, Update & Delete Example
        </h2>
        <p
          style={{
            maxWidth: "600px",
            margin: "0 auto",
            textAlign: "center",
            opacity: 0.7,
            fontSize: "0.9rem",
          }}
        >
          This demo uses the public GraphQLZero API. Mutations do not persist on
          the server, so the UI updates locally to simulate real behavior.
        </p>

        <Users />
      </div>
    </ApolloProvider>
  );
}

export default GraphQLDemo;
