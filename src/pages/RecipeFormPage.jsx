import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRecipe, createRecipe, updateRecipe } from '../services/api';
import '../App.css';

const RecipeFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    ingredients: '',
    steps: '',
    prepTime: 0,
    category: 'plat'
});

    const [loading, setLoading] = useState(isEditMode);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
    if (isEditMode) {
        getRecipe(id)
        .then((response) => {
            const data = response.data;
            setFormData({
            ...data,
            imageUrl: data.imageUrl || '', 
            ingredients: data.ingredients.join(', '),
            steps: data.steps.join('\n')
            });
            setLoading(false);
        })
        .catch(() => {
            setError("Erreur lors du chargement de la recette");
            setLoading(false);
        });
    }
}, [id, isEditMode]);

    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const dataToSend = {
        ...formData,
        ingredients: formData.ingredients.split(',').map(i => i.trim()),
        steps: formData.steps.split('\n').filter(s => s.trim() !== ''),
        prepTime: Number(formData.prepTime)
    };

    try {
        if (isEditMode) {
        await updateRecipe(id, dataToSend);
        } else {
        await createRecipe(dataToSend);
        }
        navigate(isEditMode ? `/recipe/${id}` : '/');
    } catch (err) {
        setError("Erreur lors de l'enregistrement");
        setSubmitting(false);
    }
};

    if (loading) return <div className="container">Chargement...</div>;

    return (
    <div className="container">
        <h1>{isEditMode ? "Modifier la recette" : "Ajouter une recette"}</h1>
        <form onSubmit={handleSubmit} className="recipe-form">
        <label>Titre</label>
        <input name="title" value={formData.title} onChange={handleChange} required />
        <label>URL de l'image</label>
        <input 
            type="text"
            name="imageUrl" 
            placeholder="Copiez le lien d'une image ici..."
            value={formData.imageUrl} 
            onChange={handleChange} 
        />

        <label>Description</label>
        <textarea name="description" value={formData.description} onChange={handleChange} required />

        <label>Ingrédients (séparés par des virgules)</label>
        <input name="ingredients" value={formData.ingredients} onChange={handleChange} />

        <label>Étapes (une par ligne)</label>
        <textarea name="steps" value={formData.steps} onChange={handleChange} rows="5" />

        <label>Temps de préparation (min)</label>
        <input type="number" name="prepTime" value={formData.prepTime} onChange={handleChange} />

        <label>Catégorie</label>
        <select name="category" value={formData.category} onChange={handleChange}>
            <option value="entrée">Entrée</option>
            <option value="plat">Plat</option>
            <option value="dessert">Dessert</option>
        </select>

        <div className="actions">
            <button type="submit" disabled={submitting}>
            {submitting ? "Envoi..." : "Enregistrer"}
            </button>
            <button type="button" onClick={() => navigate(-1)}>Annuler</button>
        </div>
        </form>
    </div>
    );
};

export default RecipeFormPage;