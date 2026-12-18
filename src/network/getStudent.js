const API_URL = 'https://randomuser.me/api/';
const GENDERS = ['male', 'female'];
// randomuser.me has no course data, so one is picked at random
const COURSES = [
  'Web Development',
  'Data Science',
  'UX/UI Design',
  'Cyber Security',
  'Digital Marketing',
];

/**
 * Fetches a random student from randomuser.me.
 * @param {'male'|'female'} [gender] - if omitted or invalid, male or female is picked randomly
 * @returns {Promise<{id: string, picture: string, firstname: string, name: string, age: number, course: string, city: string}>}
 *          props ready to spread into <PictureCard />
 */
export async function getStudent(gender) {
  const selectedGender = GENDERS.includes(gender)
    ? gender
    : GENDERS[Math.floor(Math.random() * GENDERS.length)];

  const response = await fetch(`${API_URL}?gender=${selectedGender}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch student: ${response.status}`);
  }

  const { results } = await response.json();
  const user = results[0];
  //Generate the points, but make more often higher numbers ** 0.5 (square root under 1 make high values more likely)
    const gpa = Math.floor(Math.random() ** 0.5 * 101)

  return {
    id: user.login.uuid,
    picture: user.picture.large,
    firstname: user.name.first,
    name: user.name.last,
    age: user.dob.age,
    course: COURSES[Math.floor(Math.random() * COURSES.length)],
    city: user.location.city,
    //Generate the points, but make more often higher numbers ** 0.5 (square root under 1 make high values more likely)
    gpa: gpa,
    graduate: gpa > 59? true:false,
  };
}

export default getStudent;
