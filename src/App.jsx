import { useState, useEffect } from "react";
import Filter from "./components/Filter";
import Header from "./components/Header";
import OpenRoles from "./components/OpenRoles";
import Loading from "./components/Loading";
import ErrorComponent from "./components/ErrorComponent";

const API_URL = "https://jobs-api-l3e2.onrender.com/api/jobs";

function App() {
    const [jobs, setJobs] = useState([]);
    const [filters, setFilters] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setIsLoading(true);
                const response = await fetch(API_URL);
                console.log(response);
                if (!response.ok) {
                    throw new Error("Failed to fetch jobs");
                }
                const data = await response.json();
                console.log(data);
                setJobs(data);
                setError(null);
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchJobs();
    }, []);

    if (error) {
        return <ErrorComponent error={error} />;
    }

    return (
        <>
            {isLoading ? (
                <Loading />
            ) : (
                <div className="wrapper">
                    <Header jobs={jobs} />
                    <Filter />
                    <OpenRoles jobs={jobs} />
                </div>
            )}
        </>
    );
}

export default App;
