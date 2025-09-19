import { useState, useEffect } from "react";

import axios from "axios";
import { Link } from "react-router-dom";

// const AboutPage:React.FC = () => {

//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => setIsLoading(false), 4000);
//     return () => clearTimeout(timer);
//   }, []);

//   if(isLoading) return <Loading />;

//   return (
//     <div>

//       <p>this is th about</p>
//     </div>
//   )
// }

// export default AboutPage

type Book = {
  key?: string;
  title?: string;
  author_name?: string[];
  cover_i?: string;
};

const About = () => {
  const [jsBooks, setJsBooks] = useState<Book[]>([]);
  const [pyBooks, setPyBooks] = useState<Book[]>([]);

  const [loadingFetch, setLoadingFetch] = useState(true);
  const [loadingAxios, setLoadingAxios] = useState(true);

  const [errorFetch, setErrorFetch] = useState();
  const [errorAxios, setErrorAxios] = useState();

  // FETCH: JavaScript books
  useEffect(() => {
    fetch(`https://openlibrary.org/search.json?q=javascript`)
      .then((res) => {
        if (!res.ok) throw new Error("Fetch failed");
        return res.json();
      })
      .then((data) => setJsBooks(data.docs))
      .catch((err) => setErrorFetch(err.message))
      .finally(() => setLoadingFetch(false));
  }, []);

  // AXIOS: Python books
  useEffect(() => {
    axios
      .get(`https://openlibrary.org/search.json?q=python`)
      .then((res) => setPyBooks(res.data.docs))
      .catch((err) => setErrorAxios(err.message))
      .finally(() => setLoadingAxios(false));
  }, []);

  return (
    <div className="p-10 space-y-10">
      {/* section for javascript books- */}
      <h2 className="justify-center items-center flex md:text-4xl font-bold text-cyan-800 justify-center items-center flex p-5">Welcome to our javascript library</h2>
      {loadingFetch && <p>Loading JavaScript books...</p>}
      {errorFetch && <p className="text-red-500">{errorFetch}</p>}
      <div className="grid grid-cols-1  p-2 md:grid-cols-3 gap-6">
        {jsBooks.slice(0, 9).map((book) => (
          <div key={book.key} className="p-4 bg-gray-200 max-h-60 justify-center items-center flex flex-col shadow-xl">

            <Link to={`/book${book.key}`}>
              <h3 className="text-lg font-semibold text-blue-600 hover:underline">
                {book.title}
              </h3>
            </Link>
            
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg`
                  : "https://via.placeholder.com/50x70?text=No+Cover"
              }
              alt={book.title}
              className="mt-2 w-20"
            />
            <p>{book.author_name?.join(", ")}</p>
          </div>
        ))}
      </div>

      {/* section for python books */}

      <h2 className=" justify-center items-center flex md:text-4xl font-bold mt-10 text-green-800 justify-center items-center flex">Welcom to our python library</h2>
      {loadingAxios && <p>Loading python books...</p>}
      {errorAxios && <p className="text-red-500">{errorAxios}</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pyBooks.slice(0, 9).map((book) => (
          <div key={book.key} className="p-4 bg-gray-200 max-h-60 justify-center items-center flex flex-col shadow-xl">

            <Link to={`/book${book.key}`}>
              <h3 className="text-lg font-semibold text-green-600 hover:underline">
                {book.title}
              </h3>
            </Link>

            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg`
                  : "https://via.placeholder.com/50x70?text=No+Cover"
              }
              alt={book.title}
              className="mt-2 w-20"
            />
            <p>{book.author_name?.join(", ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;

// const BASE_URL = `https://openlibrary.org/search.json?q=javascript`;

// interface Books {
//   key?: string;
//   title?: string;
//   author_name?: string;
//   cover_i?: string;
// }

// export default function Demo() {
//   const [books, setBooks] = useState<Books[]>([]);
//   useEffect(() => {
//     const fetchBooks = async () => {
//       const response = await fetch(
//         `https://openlibrary.org/search.json?q=javascript`
//       );
//       const books = (await response.json()) as Books[];
//       setBooks(books);
//     };
//     fetchBooks();
//   }, []);

//   return (
//     <div>
//       <h1>javascript libraries</h1>
//       <ul>
//         {books.map((book) => {
//           return (
//             <li key={book.key}>
//               {book.title}
//               <img
//                 src={
//                   book.cover_i
//                     ? `https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg`
//                     : "https://via.placeholder.com/50x70?text=No+Cover"
//                 }
//                 alt={book.title}
//                 className="w-15"
//               />

//               <p>{book.author_name}</p>
//             </li>
//           );
//         })}
//       </ul>
//     </div>
//   );
// }
