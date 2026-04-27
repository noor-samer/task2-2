const wrapper = document.getElementById('cardsWrapper');
const nextBtn = document.getElementById('nextBtn'); 
const prevBtn = document.getElementById('prevBtn'); 
const searchInput = document.querySelector('.search-box input'); 
const scrollStep = 250;

let selectedMovie = null; 

nextBtn.addEventListener('click', () => {
    wrapper.scrollBy({ left: scrollStep, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    wrapper.scrollBy({ left: -scrollStep, behavior: 'smooth' });
});

const showMessage = (msg) => {
    wrapper.innerHTML = `<p class="state-message">${msg}</p>`;
};

async function fetchMovies(query = "") {
    showMessage("Loading... طوليييييييي بالك ترا بيحمل "); 
    
    try {
        const response = await fetch('movie.json');
        if (!response.ok) throw new Error('Failed to fetch data');
        
        let movies = await response.json();

        if (query) {
            movies = movies.filter(m => 
                m.title.toLowerCase().includes(query.toLowerCase())
            );
        }

        if (movies.length === 0) {
            showMessage("No results found.");
            return;
        }

        renderMovies(movies);
        
        selectedMovie = movies[0];
        updateMovieDetails(selectedMovie);

    } catch (error) {
        showMessage("Something went wrong. Please try again."); 
        console.error(error);
    }
}

function renderMovies(movies) {
    wrapper.innerHTML = '';

    movies.forEach((movie, index) => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.style.backgroundImage = `url('${movie.image}')`;
        
        if (index === 0) card.classList.add('active');

        
        card.addEventListener('click', () => {
            selectedMovie = movie;
            updateActiveUI(card);
            updateMovieDetails(movie);
        });

        card.addEventListener('mouseenter', () => {
            updateMovieDetails(movie); 
        });

        card.addEventListener('mouseleave', () => {
            updateMovieDetails(selectedMovie); 
        });

        wrapper.appendChild(card);
    });
}

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchMovies(searchInput.value);
    }
});

function updateMovieDetails(movie) {
    if (!movie) return;
    document.querySelector('.content h1').innerHTML = movie.title.replace(':', '<br>');
    document.querySelector('.rating').textContent = movie.rating;
    document.querySelector('.year').textContent = `• ${movie.year}`;
    document.querySelector('.duration').textContent = `• ${movie.duration}`;
    document.querySelector('.description').textContent = movie.description;
}

function updateActiveUI(activeCard) {
    document.querySelectorAll('.movie-card').forEach(c => c.classList.remove('active'));
    activeCard.classList.add('active');
}

fetchMovies();
