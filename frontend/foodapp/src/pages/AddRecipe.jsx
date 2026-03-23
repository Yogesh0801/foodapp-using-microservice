import { useState } from "react";
import { addRecipe } from "../api/recipeApi";
import { useNavigate } from "react-router-dom";

const AddRecipe = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    title: "",
    ingredients: "",
    instructions: "",
    time: "",
  });

  const handleSubmit = async () => {
    try {
      await addRecipe(data);
      alert("Recipe Added");
      navigate("/");
    } catch (error) {
      if (error?.response?.status === 401) {
        alert("Please login first to add a recipe.");
        navigate("/login");
        return;
      }
      alert(error?.response?.data?.message || "Failed to add recipe");
    }
  };

  return (
    <main className="page">
      <div className="form-card">
        <h1>Add Recipe</h1>
        <input
          className="input"
          placeholder="Title"
          onChange={(e) => setData({ ...data, title: e.target.value })}
        />
        <input
          className="input"
          placeholder="Ingredients"
          onChange={(e) => setData({ ...data, ingredients: e.target.value })}
        />
        <input
          className="input"
          placeholder="Instructions"
          onChange={(e) => setData({ ...data, instructions: e.target.value })}
        />
        <input
          className="input"
          placeholder="Time"
          onChange={(e) => setData({ ...data, time: e.target.value })}
        />
        <button className="btn btn-primary" onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </main>
  );
};

export default AddRecipe;
