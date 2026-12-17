'use client'

import { useEffect, useState } from 'react';
import './index.scss';
import axios from 'axios';
import MovieCard from '../MovieCard';
import { Movie } from '@/types';

export default function MovieList(){
    const [movies, setMovies] = useState<Movie[]>([]);

    const getMovies = ()=> {
        axios({
            method: 'get',
            url: 'https://api.themoviedb.org/3/discover/movie',
            params: {
                api_key: 'b677c8e86c9efda42144107a3ed0435b',
                language: 'pt-PT'
            }
        }).then(response => {
            setMovies(response.data.results)
        })
    }

     useEffect(() =>{
        getMovies();
    }, []);

    return (
        <ul className="movie-list">
            {movies.map((movie) =>
              <MovieCard key={movie.id}
               movie = {movie}
              />
            )}
        </ul>
    );
}

//b677c8e86c9efda42144107a3ed0435b