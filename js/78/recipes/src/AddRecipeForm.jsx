import { useState } from "react";

export default function AddRecipeForm({addRecipe}) {
  const [name, setname] = useState('');
  const [picture, setpicture] = useState('');
  const [ingredients, setingredients] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const recipe = {
      name: name,
      picture: picture,
      ingredients: ingredients
    };
    addRecipe(recipe);

    setname('');
    setpicture('');
    setingredients('');
  }
  return (
    <form onSubmit={handleSubmit}>
      name: <input value={name} onChange={e => setname(e.target.value)} />
      <br />
      picture-src: <input value={picture} onChange={e => setpicture(e.target.value)} />
      <br />
      ingredients: <input value={ingredients} onChange={e => setingredients(e.target.value)} />
      <br />

      <button>submit</button>
    </form>
  )
}
