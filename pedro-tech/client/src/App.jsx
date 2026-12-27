import "./App.css";
import { useQuery, gql, useMutation } from "@apollo/client";

const GET_USERS = gql`
  query GetUsers {
    getUsers {
      id
      name
      age
    }
  }
`;

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      name
      age
      isMarried
    }
  }
`;

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $age: Int!, $isMarried: Boolean!) {
    createUser(name: $name, age: $age, isMarried: $isMarried) {
      id
      name
    }
  }
`;

function App() {
  const {
    data: getUsersData,
    error: getUsersError,
    loading: getUsersLoading
  } = useQuery(GET_USERS);

  const {
    data: getUserByIdData,
    error: getUserByIdError,
    loading: getUserByIdLoading
  } = useQuery(GET_USER_BY_ID, {
    variables: {
      id: "2"
    }
  });

  const [createUser] = useMutation(CREATE_USER);

  async function handleCreateUser(e) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);

    createUser({
      variables: {
        name: formData.get("name"),
        age: parseInt(formData.get("age")),
        isMarried: formData.get("is-married") === "on" ? true : false
      }
    });
  }

  if (getUsersLoading) return <p>Data Loading ...</p>;
  if (getUsersError) return <p>Error {getUsersError.message}</p>;

  return (
    <>
      <form method="post" onSubmit={handleCreateUser}>
        <input name="name" placeholder="Name" />
        <input name="age" placeholder="Age" type="number" />
        <label>
          Married:{" "}
          <input name="is-married" type="checkbox" defaultChecked={false} />
        </label>
        <button>Create</button>
      </form>

      {getUserByIdLoading ? (
        <p>Loading User ...</p>
      ) : (
        <h2>Choosen User: {getUserByIdData.getUserById.name}</h2>
      )}
      <h2>Users</h2>
      <div>
        {getUsersData.getUsers.map((user) => (
          <div key={user.id}>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
