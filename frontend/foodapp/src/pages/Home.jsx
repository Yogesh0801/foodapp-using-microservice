import { useCallback, useEffect, useState } from "react";
import { getRecipes, deleteRecipe } from "../api/recipeApi";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const navigate = useNavigate();

  const fetchRecipes = useCallback(async () => {
    const res = await getRecipes();
    setRecipes(res.data);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRecipes();
  }, [fetchRecipes]);

  const handleDelete = async (id) => {
    await deleteRecipe(id);
    fetchRecipes(); // refresh
  };

  return (
    <main className="page">
      <div className="page-header">
        <h1>All Recipes</h1>
        <button className="btn btn-primary" onClick={() => navigate("/add-recipe")}>
          Add Recipe
        </button>
      </div>

      {recipes.length === 0 ? (
        <div className="empty-state">No recipes found. Add your first recipe.</div>
      ) : (
        <div className="recipe-grid">
          {recipes.map((item) => (
            <article key={item._id} className="card">
              <h3>{item.title}</h3>
              <p>
                <strong>Ingredients:</strong> {item.ingredients}
              </p>
              <p>
                <strong>Instructions:</strong> {item.instructions}
              </p>
              <p>
                <strong>Time:</strong> {item.time}
              </p>
              <div className="card-actions">
                <button className="btn btn-secondary" onClick={() => navigate(`/edit/${item._id}`)}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(item._id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default Home;
