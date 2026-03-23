import { useEffect, useState } from "react";
import { updateRecipe, getRecipes } from "../api/recipeApi";
import { useParams, useNavigate } from "react-router-dom";

const EditRecipe = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    title: "",
    ingredients: "",
    instructions: "",
    time: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const res = await getRecipes();
      const recipe = res.data.find((item) => item._id === id);
      if (recipe) {
        setData(recipe);
      }
    };

    fetchData();
  }, [id]);

  const handleUpdate = async () => {
    await updateRecipe(id, data);
    alert("Updated");
    navigate("/");
  };

  return (
    <main className="page">
      <div className="form-card">
        <h1>Edit Recipe</h1>
        <input
          className="input"
          value={data.title}
          onChange={(e) => setData({ ...data, title: e.target.value })}
        />
        <input
          className="input"
          value={data.ingredients}
          onChange={(e) => setData({ ...data, ingredients: e.target.value })}
        />
        <input
          className="input"
          value={data.instructions}
          onChange={(e) => setData({ ...data, instructions: e.target.value })}
        />
        <input
          className="input"
          value={data.time}
          onChange={(e) => setData({ ...data, time: e.target.value })}
        />
        <button className="btn btn-primary" onClick={handleUpdate}>
          Update
        </button>
      </div>
    </main>
  );
};

export default EditRecipe;
