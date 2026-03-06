import { Link } from 'react-router-dom';

const RecipeCard = ({ recipe }) => {
    return (
    <div className="recipe-card">
        <h3>{recipe.title}</h3>
        <img 
        src={recipe.imageUrl} 
        alt={recipe.title} 
        style={{ width: '100%', height: '180px', objectFit: 'cover' }}
        />

        <p>{recipe.description}</p>
        <div className="recipe-info">
            <span>{recipe.prepTime} min</span>
            <br />
            <span>{recipe.category}</span>
        </div>
        <Link to={`/recipe/${recipe.id}`} className="btn-detail">
        Voir détail
        </Link>
    </div>
    );
};

export default RecipeCard;