import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient'; // Adjust the path to your supabase config
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function AdminOverall() {
  const [contestants, setContestants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Define the async function to fetch data
    const fetchContestants = async () => {
      const { data, error } = await supabase
        .from('contestants') // Replace with your exact table name
        .select('id, name, image_url, votes') // List your exact column names (or use '*' for all)
        .order('votes', { ascending: false }); // Sorts from highest votes to lowest

      if (error) {
        console.error('Error fetching data:', error.message);
      } else {
        setContestants(data);
      }
      setLoading(false);
    };

    // 2. Call the function when the component mounts
    fetchContestants();
  }, []);

  if (loading) return <p>Loading contestants...</p>;

  return (
    <div>
      {contestants.map((person) => (
        <div key={person.id}>
          <img src={person.image_url} alt={person.name} width="100" />
          <h3>{person.name}</h3>
          <p>Votes: {person.votes}</p>
        </div>
      ))}
    </div>
  );
}

export default AdminOverall;
