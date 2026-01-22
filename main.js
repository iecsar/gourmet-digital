function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('-translate-x-full');
}

async function showDetails(id) {
    const modal = document.getElementById('modal');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = '<p class="text-center">Cargando receta...</p>';
    modal.classList.remove('hidden');

    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
        const data = await response.json();
        const meal = data.meals[0];

        content.innerHTML = `
            <h2 class="text-3xl font-bold text-brand-dark mb-4">${meal.strMeal}</h2>
            <img src="${meal.strMealThumb}" class="w-full h-64 object-cover rounded-lg mb-4">
            <div class="space-y-4 text-left">
                <h3 class="font-bold border-b-2 border-brand-accent inline-block">Instrucciones:</h3>
                <p class="text-gray-700 leading-relaxed">${meal.strInstructions}</p>
            </div>
        `;
    } catch (error) {
        content.innerHTML = '<p class="text-red-500 text-center">Error al conectar con la API.</p>';
    }
}

function closeModal() {
    document.getElementById('modal').classList.add('hidden');
}

async function fetchMeats() {
    try {
        const response = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Beef');
        const data = await response.json();
        const container = document.getElementById('grid-container');

        data.meals.slice(0, 8).forEach(meal => {
            const card = document.createElement('div');
            card.className = "bg-white p-4 rounded-xl shadow-lg flex flex-col items-center text-center";
            
            card.innerHTML = `
                <img src="${meal.strMealThumb}" class="rounded-lg mb-4 w-full h-40 object-cover" />
                <h3 class="font-bold mb-4 h-12 overflow-hidden text-brand-dark">${meal.strMeal}</h3>
                <button onclick="showDetails('${meal.idMeal}')" 
                        class="bg-brand-accent text-white px-4 py-2 rounded transition duration-300 ease-in-out hover:scale-110 active:bg-brand-dark">
                    Ver Detalles
                </button>
            `;
            container.appendChild(card);
        });
    } catch (e) {
        console.error("Error en la petición inicial:", e);
    }
}

async function filterByCategory(category) {

    const container = document.getElementById('grid-container');
    container.innerHTML = '<p class="text-center col-span-full text-brand-accent">Buscando las mejores recetas de ' + category + '...</p>';
    
    if (window.innerWidth < 1024) {
        toggleSidebar();
    }

    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
        const data = await response.json();
        
        container.innerHTML = '';

        if (data.meals) {
            data.meals.slice(0, 8).forEach(meal => {
                const card = document.createElement('div');
                card.className = "bg-white p-4 rounded-xl shadow-lg flex flex-col items-center text-center border border-gray-100";
                
                card.innerHTML = `
                    <img src="${meal.strMealThumb}" class="rounded-lg mb-4 w-full h-40 object-cover" />
                    <h3 class="font-bold mb-4 h-12 overflow-hidden text-brand-dark">${meal.strMeal}</h3>
                    <button onclick="showDetails('${meal.idMeal}')" 
                            class="bg-brand-accent text-white px-4 py-2 rounded transition duration-300 ease-in-out hover:scale-110 active:bg-brand-dark">
                        Ver Detalles
                    </button>
                `;
                container.appendChild(card);
            });
        }
    } catch (error) {
        container.innerHTML = '<p class="text-red-500 col-span-full">Error al filtrar categorías.</p>';
    }
}

fetchMeats();