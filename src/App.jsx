import { useState, useEffect} from 'react'
import Map from './components/map.jsx'
import Loader from './components/loader.jsx';

function App() {
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/events');
        const { events } = await res.json();
        setEventData(events);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);


  return (
    <>
      <div>
        { !loading ? <Map eventData={eventData} /> : <Loader /> }
      </div>
    </>
  )
}

export default App
