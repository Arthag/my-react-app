import { useEffect, useState } from "react";
import PictureCard from "./PictureCard";
import getStudent from "../network/getStudent";

function Student() {
    const [female, setFemale] = useState(null);
    const [male, setMale] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        Promise.all([getStudent('female'), getStudent('male')])
            .then(([f, m]) => {
                if (cancelled) return;
                setFemale(f);
                setMale(m);
            })
            .catch((err) => {
                if (!cancelled) setError(err.message);
            });

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <section id="student" className="px-6 py-10">
            <h2 className="mb-6 text-center text-3xl font-bold">Students of the moment</h2>
            {error && <p className="text-center text-red-600">Could not load students: {error}</p>}
            {!error && !(female && male) && <p className="text-center text-gray-500">Loading...</p>}
            <div className="flex flex-wrap items-start justify-center gap-6">
                {female && <PictureCard {...female} />}
                {male && <PictureCard {...male} />}
            </div>
        </section>
    );
}

export default Student;
