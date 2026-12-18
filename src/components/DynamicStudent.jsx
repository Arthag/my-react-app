import PictureCard from "./PictureCard";

function DynamicStudent(props) {
    return (
        <section id="student" className="px-6 py-10">
            <h2 className="mb-6 text-center text-3xl font-bold">{props.headline}</h2>
            <div className="flex flex-wrap items-start justify-center gap-6">
                {props.students.map((student) => (
                    <PictureCard key={`${props.keyPrefix}${student.id}`} {...student} />
                ))}
            </div>
        </section>
    );
}

export default DynamicStudent;
