const celebrities = [

/* ⚽ Football (10) */
{ name: "Lionel Messi", dob: "24/06/1987", category: "Football" },
{ name: "Cristiano Ronaldo", dob: "05/02/1985", category: "Football" },
{ name: "Neymar Jr", dob: "05/02/1992", category: "Football" },
{ name: "Kylian Mbappe", dob: "20/12/1998", category: "Football" },
{ name: "Erling Haaland", dob: "21/07/2000", category: "Football" },
{ name: "Kevin De Bruyne", dob: "28/06/1991", category: "Football" },
{ name: "Robert Lewandowski", dob: "21/08/1988", category: "Football" },
{ name: "Mohamed Salah", dob: "15/06/1992", category: "Football" },
{ name: "Harry Kane", dob: "28/07/1993", category: "Football" },
{ name: "Luka Modric", dob: "09/09/1985", category: "Football" },

/* 🎬 Bollywood Actors (10) */
{ name: "Shah Rukh Khan", dob: "02/11/1965", category: "Bollywood Actor" },
{ name: "Salman Khan", dob: "27/12/1965", category: "Bollywood Actor" },
{ name: "Aamir Khan", dob: "14/03/1965", category: "Bollywood Actor" },
{ name: "Akshay Kumar", dob: "09/09/1967", category: "Bollywood Actor" },
{ name: "Hrithik Roshan", dob: "10/01/1974", category: "Bollywood Actor" },
{ name: "Ranbir Kapoor", dob: "28/09/1982", category: "Bollywood Actor" },
{ name: "Ranveer Singh", dob: "06/07/1985", category: "Bollywood Actor" },
{ name: "Ajay Devgn", dob: "02/04/1969", category: "Bollywood Actor" },
{ name: "Shahid Kapoor", dob: "25/02/1981", category: "Bollywood Actor" },
{ name: "Varun Dhawan", dob: "24/04/1987", category: "Bollywood Actor" },

/* 🎬 Bollywood Actresses (10) */
{ name: "Deepika Padukone", dob: "05/01/1986", category: "Bollywood Actress" },
{ name: "Alia Bhatt", dob: "15/03/1993", category: "Bollywood Actress" },
{ name: "Katrina Kaif", dob: "16/07/1983", category: "Bollywood Actress" },
{ name: "Priyanka Chopra", dob: "18/07/1982", category: "Bollywood Actress" },
{ name: "Kareena Kapoor", dob: "21/09/1980", category: "Bollywood Actress" },
{ name: "Anushka Sharma", dob: "01/05/1988", category: "Bollywood Actress" },
{ name: "Shraddha Kapoor", dob: "03/03/1987", category: "Bollywood Actress" },
{ name: "Kiara Advani", dob: "31/07/1992", category: "Bollywood Actress" },
{ name: "Kriti Sanon", dob: "27/07/1990", category: "Bollywood Actress" },
{ name: "Madhuri Dixit", dob: "15/05/1967", category: "Bollywood Actress" },

/* 🎬 Hollywood Actors (10) */
{ name: "Leonardo DiCaprio", dob: "11/11/1974", category: "Hollywood Actor" },
{ name: "Brad Pitt", dob: "18/12/1963", category: "Hollywood Actor" },
{ name: "Tom Cruise", dob: "03/07/1962", category: "Hollywood Actor" },
{ name: "Robert Downey Jr", dob: "04/04/1965", category: "Hollywood Actor" },
{ name: "Chris Hemsworth", dob: "11/08/1983", category: "Hollywood Actor" },
{ name: "Chris Evans", dob: "13/06/1981", category: "Hollywood Actor" },
{ name: "Dwayne Johnson", dob: "02/05/1972", category: "Hollywood Actor" },
{ name: "Johnny Depp", dob: "09/06/1963", category: "Hollywood Actor" },
{ name: "Will Smith", dob: "25/09/1968", category: "Hollywood Actor" },
{ name: "Keanu Reeves", dob: "02/09/1964", category: "Hollywood Actor" },

/* 🎬 Hollywood Actresses (10) */
{ name: "Angelina Jolie", dob: "04/06/1975", category: "Hollywood Actress" },
{ name: "Scarlett Johansson", dob: "22/11/1984", category: "Hollywood Actress" },
{ name: "Jennifer Lawrence", dob: "15/08/1990", category: "Hollywood Actress" },
{ name: "Emma Watson", dob: "15/04/1990", category: "Hollywood Actress" },
{ name: "Margot Robbie", dob: "02/07/1990", category: "Hollywood Actress" },
{ name: "Natalie Portman", dob: "09/06/1981", category: "Hollywood Actress" },
{ name: "Gal Gadot", dob: "30/04/1985", category: "Hollywood Actress" },
{ name: "Anne Hathaway", dob: "12/11/1982", category: "Hollywood Actress" },
{ name: "Julia Roberts", dob: "28/10/1967", category: "Hollywood Actress" },
{ name: "Meryl Streep", dob: "22/06/1949", category: "Hollywood Actress" },

/* 🏏 Indian Male Cricketers (10) */
{ name: "Virat Kohli", dob: "05/11/1988", category: "Indian Cricketer" },
{ name: "Rohit Sharma", dob: "30/04/1987", category: "Indian Cricketer" },
{ name: "MS Dhoni", dob: "07/07/1981", category: "Indian Cricketer" },
{ name: "Sachin Tendulkar", dob: "24/04/1973", category: "Indian Cricketer" },
{ name: "Jasprit Bumrah", dob: "06/12/1993", category: "Indian Cricketer" },
{ name: "Hardik Pandya", dob: "11/10/1993", category: "Indian Cricketer" },
{ name: "KL Rahul", dob: "18/04/1992", category: "Indian Cricketer" },
{ name: "Ravindra Jadeja", dob: "06/12/1988", category: "Indian Cricketer" },
{ name: "Ravichandran Ashwin", dob: "17/09/1986", category: "Indian Cricketer" },
{ name: "Shubman Gill", dob: "08/09/1999", category: "Indian Cricketer" },

/* 🏏 Overseas Cricketers (10) */
{ name: "Babar Azam", dob: "15/10/1994", category: "Overseas Cricketer" },
{ name: "Joe Root", dob: "30/12/1990", category: "Overseas Cricketer" },
{ name: "Ben Stokes", dob: "04/06/1991", category: "Overseas Cricketer" },
{ name: "Kane Williamson", dob: "08/08/1990", category: "Overseas Cricketer" },
{ name: "David Warner", dob: "27/10/1986", category: "Overseas Cricketer" },
{ name: "Steve Smith", dob: "02/06/1989", category: "Overseas Cricketer" },
{ name: "AB de Villiers", dob: "17/02/1984", category: "Overseas Cricketer" },
{ name: "Trent Boult", dob: "22/07/1989", category: "Overseas Cricketer" },
{ name: "Jos Buttler", dob: "08/09/1990", category: "Overseas Cricketer" },
{ name: "Kagiso Rabada", dob: "25/05/1995", category: "Overseas Cricketer" },

/* 🌍 World Leaders / Politicians / Business (10) */
{ name: "Narendra Modi", dob: "17/09/1950", category: "World Leader" },
{ name: "Joe Biden", dob: "20/11/1942", category: "World Leader" },
{ name: "Vladimir Putin", dob: "07/10/1952", category: "World Leader" },
{ name: "Xi Jinping", dob: "15/06/1953", category: "World Leader" },
{ name: "Rishi Sunak", dob: "12/05/1980", category: "World Leader" },
{ name: "Elon Musk", dob: "28/06/1971", category: "Businessman" },
{ name: "Mukesh Ambani", dob: "19/04/1957", category: "Businessman" },
{ name: "Gautam Adani", dob: "24/06/1962", category: "Businessman" },
{ name: "Bill Gates", dob: "28/10/1955", category: "Businessman" },
{ name: "Mark Zuckerberg", dob: "14/05/1984", category: "Businessman" }

];