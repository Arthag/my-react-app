const grades = [
  [97, 'A+'],
  [93, 'A'],
  [90, 'A-'],
  [87, 'B+'],
  [83, 'B'],
  [80, 'B-'],
  [77, 'C+'],
  [73, 'C'],
  [70, 'C-'],
  [67, 'D+'],
  [63, 'D'],
  [60, 'D-'],
  [0, 'F'],
];

function PictureCard(props){
    const { id, picture, firstname, name, age, course, city, gpa, graduate } = props;

    return(
        <article className="card w-fit rounded-lg border border-gray-200 p-4 shadow-md" id={`student-${id}`}>
            <div className="card-top flex items-center gap-4">
                <img className="rounded-full" src={picture} alt={`${firstname} ${name}`} />
                <h3 className="text-lg font-semibold">{firstname} {name}</h3>
            </div>
            <ul className="card-details mt-4 list-none p-0 text-left">
                <li>ID: {id}</li>
                <li>Age: {age}</li>
                <li>Course: {course}</li>
                <li>City: {city}</li>
                <li>Graduated: {graduate?'Yes':'No'}</li>
                <li className={gpa<60? 'text-red-500':''}>Grade: {grades.find(([min]) => gpa >= min)[1]}</li>
                <li>GPA: {gpa}</li>
                
            </ul>
        </article>
    );
}

export default PictureCard;
