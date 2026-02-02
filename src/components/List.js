let moviesListArr = [
  
  {
    "id": 2,
    "title": "Interstellar",
    "year": 2014,
    "genre": "Sci-Fi",
    "rating": 8.6,
    "poster": "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
  },
  {
    "id": 3,
    "title": "The Dark Knight",
    "year": 2008,
    "genre": "Action",
    "rating": 9.0,
    "poster": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    "id": 4,
    "title": "Avatar",
    "year": 2009,
    "genre": "Fantasy",
    "rating": 7.8,
    "poster": "https://image.tmdb.org/t/p/w500/6EiRUJpuoeQPghrs3YNktfnqOVh.jpg"
  },
  {
    "id": 5,
    "title": "Avengers: Endgame",
    "year": 2019,
    "genre": "Superhero",
    "rating": 8.4,
    "poster": "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
  },
  {
    "id": 6,
    "title": "KGF Chapter 2",
    "year": 2022,
    "genre": "Action",
    "rating": 8.2,
    "poster": "https://image.tmdb.org/t/p/w500/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg"
  },
  
  {
    "id": 9,
    "title": "Joker",
    "year": 2019,
    "genre": "Crime/Drama",
    "rating": 8.5,
    "poster": "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"
  },

  {
    "id": 11,
    "title": "Titanic",
    "year": 1997,
    "genre": "Romance/Drama",
    "rating": 7.9,
    "poster": "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
  },
  {
    "id": 12,
    "title": "Gladiator",
    "year": 2000,
    "genre": "Action/Drama",
    "rating": 8.5,
    "poster": "https://image.tmdb.org/t/p/w500/ehGpN04mLJIrSnxcZBMvHeG0eDc.jpg"
  },
  {
    "id": 13,
    "title": "The Matrix",
    "year": 1999,
    "genre": "Sci-Fi",
    "rating": 8.7,
    "poster": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"
  },
  {
    "id": 14,
    "title": "Forrest Gump",
    "year": 1994,
    "genre": "Drama",
    "rating": 8.8,
    "poster": "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg"
  },

  {
    "id": 16,
    "title": "3 Idiots",
    "year": 2009,
    "genre": "Comedy/Drama",
    "rating": 8.4,
    "poster": "https://image.tmdb.org/t/p/w500/66A9MqXOyVFCssoloscw79z8Tew.jpg"
  },

  {
    "id": 18,
    "title": "The Godfather",
    "year": 1972,
    "genre": "Crime",
    "rating": 9.2,
    "poster": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"
  },
  {
    "id": 19,
    "title": "The Shawshank Redemption",
    "year": 1994,
    "genre": "Drama",
    "rating": 9.3,
    "poster": "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg"
  },
  {
    "id": 20,
    "title": "Iron Man",
    "year": 2008,
    "genre": "Superhero",
    "rating": 7.9,
    "poster": "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg"
  },

  {
    "id": 21,
    "title": "Doctor Strange",
    "year": 2016,
    "genre": "Fantasy",
    "rating": 7.5,
    "poster": "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg"
  },
  {
    "id": 22,
    "title": "Spider-Man: No Way Home",
    "year": 2021,
    "genre": "Superhero",
    "rating": 8.3,
    "poster": "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"
  },
  {
    "id": 23,
    "title": "Black Panther",
    "year": 2018,
    "genre": "Superhero",
    "rating": 7.3,
    "poster": "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"
  },
  {
    "id": 25,
    "title": "The Lion King",
    "year": 1994,
    "genre": "Animation",
    "rating": 8.5,
    "poster": "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg"
  },

  {
    "id": 26,
    "title": "Fight Club",
    "year": 1999,
    "genre": "Drama",
    "rating": 8.8,
    "poster": "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg"
  },
  {
    "id": 27,
    "title": "Parasite",
    "year": 2019,
    "genre": "Thriller",
    "rating": 8.6,
    "poster": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
  },
  {
    "id": 28,
    "title": "La La Land",
    "year": 2016,
    "genre": "Musical",
    "rating": 8.0,
    "poster": "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg"
  },
  
  {
    "id": 30,
    "title": "Mission Impossible: Fallout",
    "year": 2018,
    "genre": "Action",
    "rating": 7.7,
    "poster": "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg"
  },

  {
    "id": 31,
    "title": "Rocky",
    "year": 1976,
    "genre": "Sports/Drama",
    "rating": 8.1,
    "poster": "https://image.tmdb.org/t/p/w500/uhZ2u1kq1QZV15Qv4U4h5GZ5mE8.jpg"
  },
  {
    "id": 32,
    "title": "Deadpool",
    "year": 2016,
    "genre": "Action/Comedy",
    "rating": 8.0,
    "poster": "https://image.tmdb.org/t/p/w500/yGSxMiF0cYuAiyuve5DA6bnWEOI.jpg"
  },
  {
    "id": 33,
    "title": "The Wolf of Wall Street",
    "year": 2013,
    "genre": "Biography",
    "rating": 8.2,
    "poster": "https://image.tmdb.org/t/p/w500/pWHf4khOloNVfCxscsXFj3jj6gP.jpg"
  },
  {
    "id": 34,
    "title": "Mad Max: Fury Road",
    "year": 2015,
    "genre": "Action",
    "rating": 8.1,
    "poster": "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg"
  },
  {
    "id": 35,
    "title": "Tenet",
    "year": 2020,
    "genre": "Sci-Fi",
    "rating": 7.4,
    "poster": "https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijEvCA.jpg"
  },

  {
    "id": 36,
    "title": "Zindagi Na Milegi Dobara",
    "year": 2011,
    "genre": "Drama",
    "rating": 8.2,
    "poster": "https://image.tmdb.org/t/p/w500/4Z2wV5m2rXyZTcZZRr9G6X2O8Da.jpg"
  },
  {
    "id": 37,
    "title": "Andhadhun",
    "year": 2018,
    "genre": "Thriller",
    "rating": 8.3,
    "poster": "https://image.tmdb.org/t/p/w500/2F3pVYhZK8z4KZ9mVqjzq0XWbZ.jpg"
  },
  {
    "id": 38,
    "title": "Drishyam",
    "year": 2015,
    "genre": "Thriller",
    "rating": 8.2,
    "poster": "https://image.tmdb.org/t/p/w500/6gWw3zU8pF4l1QkFJ8R0O8kQ3Vo.jpg"
  },
  {
    "id": 39,
    "title": "Lagaan",
    "year": 2001,
    "genre": "Drama/Sports",
    "rating": 8.1,
    "poster": "https://image.tmdb.org/t/p/w500/jyZ0rjRZp8aKZLQ3v0bKQhYvC1z.jpg"
  },
  {
    "id": 40,
    "title": "PK",
    "year": 2014,
    "genre": "Comedy/Drama",
    "rating": 8.0,
    "poster": "https://image.tmdb.org/t/p/w500/5nXKp7sD6N3Aq9Nn4G8lFJQZ0rG.jpg"
  },

  {
    "id": 41,
    "title": "Batman Begins",
    "year": 2005,
    "genre": "Action",
    "rating": 8.2,
    "poster": "https://image.tmdb.org/t/p/w500/1P3ZyEq02wcTMd3iE4ebtLvncvH.jpg"
  },
  {
    "id": 42,
    "title": "Thor: Ragnarok",
    "year": 2017,
    "genre": "Fantasy",
    "rating": 7.9,
    "poster": "https://image.tmdb.org/t/p/w500/rzRwTcFvttcN1ZpX2xv4j3tSdJu.jpg"
  },
  {
    "id": 43,
    "title": "Captain America: Civil War",
    "year": 2016,
    "genre": "Superhero",
    "rating": 7.8,
    "poster": "https://image.tmdb.org/t/p/w500/kSBXou5Ac7vEqKd97wotJumyJvU.jpg"
  },
  {
    "id": 44,
    "title": "Dune",
    "year": 2021,
    "genre": "Sci-Fi",
    "rating": 8.1,
    "poster": "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg"
  },
  {
    "id": 45,
    "title": "Oppenheimer",
    "year": 2023,
    "genre": "Biography/Drama",
    "rating": 8.6,
    "poster": "https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIt8st5dglvd.jpg"
  },

  {
    "id": 46,
    "title": "Barbie",
    "year": 2023,
    "genre": "Comedy/Fantasy",
    "rating": 7.2,
    "poster": "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg"
  },
  {
    "id": 47,
    "title": "Skyfall",
    "year": 2012,
    "genre": "Action/Spy",
    "rating": 7.8,
    "poster": "https://image.tmdb.org/t/p/w500/izrHg2UzxG3YXTBcKFaUbYp9LWA.jpg"
  },
  {
    "id": 48,
    "title": "The Revenant",
    "year": 2015,
    "genre": "Adventure/Drama",
    "rating": 8.0,
    "poster": "https://image.tmdb.org/t/p/w500/oXUWEc5i3wYyFnL1Ycu8ppxxPvs.jpg"
  },
  {
    "id": 49,
    "title": "A Quiet Place",
    "year": 2018,
    "genre": "Horror/Thriller",
    "rating": 7.5,
    "poster": "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg"
  },
  {
    "id": 50,
    "title": "Edge of Tomorrow",
    "year": 2014,
    "genre": "Sci-Fi/Action",
    "rating": 7.9,
    "poster": "https://image.tmdb.org/t/p/w500/uUHvlkLavotfGsNtosDy8ShsIYF.jpg"
  }
];

export default moviesListArr;
