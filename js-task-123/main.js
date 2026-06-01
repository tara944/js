const users = [
  {
    id: 101,
    name: "  alex JOHNSON ",
    dob: "1992-06-15",
    salary: "55000",
    skills: ["html", "css", "javascript"]
  },
  {
    id: 102,
    name: "  maria  smith  ",
    dob: "1988-11-03",
    salary: "72000",
    skills: ["react", "node", "css"]
  },
  {
    id: 103,
    name: "john doe",
    dob: "1996-02-25",
    salary: "48000",
    skills: ["vue", "javascript", "html"]
  }
];


//  STRING OPERATIONS 

function toTitleCase(name) {
  return name
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const formattedNames = users.map(user => toTitleCase(user.name));

console.log("Formatted Names:");
console.log(formattedNames);


//  ARRAY OPERATIONS 

const allSkills = users.map(user => user.skills).flat();

const uniqueSkills = [...new Set(allSkills)].sort();

const javascriptUsers = users.filter(user =>
  user.skills.includes("javascript")
).length;

console.log("\nUnique Skills:");
console.log(uniqueSkills);

console.log("\nJavaScript Users Count:");
console.log(javascriptUsers);


//  NUMBER OPERATIONS 

const salaries = users.map(user => Number(user.salary));

const totalSalary = salaries.reduce(
  (sum, salary) => sum + salary,
  0
);

const salaryStats = {
  average: Math.round(totalSalary / salaries.length),
  highest: Math.max(...salaries),
  lowest: Math.min(...salaries)
};

console.log("\nSalary Statistics:");
console.log(salaryStats);


//  DATE OPERATIONS 

function calculateAge(dob) {
  const birthDate = new Date(dob);
  const today = new Date();

  let age =
    today.getFullYear() - birthDate.getFullYear();

  const monthDiff =
    today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (
      monthDiff === 0 &&
      today.getDate() < birthDate.getDate()
    )
  ) {
    age--;
  }

  return age;
}

const usersWithAge = users.map(user => ({
  name: toTitleCase(user.name),
  age: calculateAge(user.dob)
}));

const oldestUser = usersWithAge.reduce(
  (oldest, current) =>
    current.age > oldest.age
      ? current
      : oldest
);

console.log("\nUsers With Age:");
console.log(usersWithAge);

console.log("\nOldest User:");
console.log(oldestUser);