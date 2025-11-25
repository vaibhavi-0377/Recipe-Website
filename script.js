const apiBase = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');
const recipesContainer = document.getElementById('recipes');

const modal = document.getElementById('recipeModal');
const closeButton = document.querySelector('.close-button');
const modalBody = document.getElementById('modal-body');

// Event listeners
searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim();
  if (query) fetchRecipes(query);
});

closeButton.addEventListener('click', () => {
  closeModal();
});

// Fetch recipes from API
async function fetchRecipes(query) {
  try {
    const res = await fetch(apiBase + encodeURIComponent(query));
    const data = await res.json();
    if (data.meals) {
      displayRecipes(data.meals);
    } else {
      recipesContainer.innerHTML = `<p>No recipes found for "${query}".</p>`;
    }
  } catch (err) {
    console.error('Error fetching recipes:', err);
    recipesContainer.innerHTML = `<p>Something went wrong. Try again.</p>`;
  }
}

// Display list of recipe cards
function displayRecipes(meals) {
  recipesContainer.innerHTML = ''; // clear

  meals.forEach(meal => {
    const card = document.createElement('div');
    card.classList.add('recipe-card');

    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <div class="info">
        <h3>${meal.strMeal}</h3>
        <p>${meal.strArea} — ${meal.strCategory}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      showRecipeModal(meal);
    });

    recipesContainer.appendChild(card);
  });
}

// Show recipe details in modal
function showRecipeModal(meal) {
  modalBody.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="max-width:100%;"/>
    <h3>Instructions</h3>
    <p>${meal.strInstructions}</p>
    <h3>Ingredients</h3>
    <ul>
      ${getIngredients(meal).map(ing => `<li>${ing}</li>`).join('')}
    </ul>
  `;
  modal.style.display = 'flex';
}

// Close modal
function closeModal() {
  modal.style.display = 'none';
}

// Helper: extract ingredients + measures
function getIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }
  return ingredients;
}

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});
