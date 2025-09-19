
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";


interface BookDetail{
  title:string;
  description?: string;
  cover_i?: string;
};

const BookDetails = () => {
  const { id } = useParams();
    const [book, setBook] = useState<BookDetail|null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState();

  useEffect(() => {
    fetch(`https://openlibrary.org/works/${id}.json`)
      .then((res) => {
        if (!res.ok) throw new Error("failed to fetch book details");
        return res.json();
      })
      .then((data) => setBook(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading book details</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>
        <img
          src={
            book?.cover_i
              ? `https://covers.openlibrary.org/b/id/${book?.cover_i}-S.jpg`
              : "https://via.placeholder.com/50x70?text=No+Cover"
          }
          alt={book?.title}
          className="mt-2 w-20"
        />
        <p>
            {typeof book?.description === "string"
          ? book.description
          : book?.description}

        </p>
      </h1>
    </div>
  );
};

export default BookDetails;
