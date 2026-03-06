import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getRecipe, deleteRecipe } from '../services/api';
import '../App.css';

const RecipeDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getRecipe(id)
            .then((response) => {
                setRecipe(response.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Impossible de charger la recette.");
                setLoading(false);
            });
    }, [id]);

    const handleDelete = async () => {
        const confirmDelete = window.confirm("Cette suppression est irrévocable");
        
        if (confirmDelete) {
            try {
                await deleteRecipe(id);
                navigate('/'); 
            } catch (err) {
                alert("Erreur lors de la suppression de la recette.");
            }
        }
    };

    if (loading) return <div className="container">Chargement...</div>;
    if (error) return <div className="container error">{error}</div>;

    return (
        <div className="container">
            <h1>{recipe.title}</h1>
            
            {recipe.imageUrl && (
                <img 
                    src={recipe.imageUrl} 
                    alt={recipe.title} 
                    className="detail-image"
                />
            )}

            <p className="category-badge">{recipe.category}</p>
            <p className="detail-description">{recipe.description}</p>

            <h3>Ingrédients</h3>
            <ul>
                {recipe.ingredients.map((ing, index) => <li key={index}>{ing}</li>)}
            </ul>

            <h3>Étapes</h3>
            <ol>
                {recipe.steps.map((step, index) => <li key={index}>{step}</li>)}
            </ol>

            <div className="actions">
                <Link to={`/edit/${id}`} className="btn-edit">Modifier</Link>
                <button className="btn-delete" onClick={handleDelete}>
                    Supprimer
                </button>
                <Link to="/" className="btn-back">Retour à la liste</Link>
            </div>
        </div>
    );
};

export default RecipeDetailPage;