import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();

  return (
   <div>
      <h1>Home Page 1</h1>
      <button onClick={() => navigate("/about")}>
        Go to About (using useNavigate)
      </button >
    </div>
  );
}

export default Home;
