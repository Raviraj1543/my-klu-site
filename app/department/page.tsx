// app/department/page.tsx

export const metadata = {
  title: "Department Info",
};

async function getDepartmentData() {
  return {
    name: "CSE Department",
    description: "This department teaches core and advanced computer science subjects.",
    faculty: [
      { id: 1, name: "Dr. Ramesh" },
      { id: 2, name: "Prof. Kumar" },
      { id: 3, name: "Dr. Anjali" },
    ],
    contact: {
      email: "cse@klu.ac.in",
      phone: "123-456-7890",
    },
  };
}

export default async function DepartmentPage() {
  const data = await getDepartmentData(); // SSG: generated at build time

  return (
    <div style={{ padding: "20px" }}>
      <h1>Department Information</h1>

      <h2>{data.name}</h2>
      <p>{data.description}</p>

      <h3>Faculty Members</h3>
      <ul>
        {data.faculty.map((f) => (
          <li key={f.id}>{f.name}</li>
        ))}
      </ul>

      <h3>Contact Information</h3>
      <p>Email: {data.contact.email}</p>
      <p>Phone: {data.contact.phone}</p>
    </div>
  );
}
