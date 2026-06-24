function StudentForm() {
  return (
    <form className="form">
      <input type="text" placeholder="Student Name" />

      <input type="number" placeholder="Age" />

      <input type="text" placeholder="Grade" />

      <button>Add Student</button>
    </form>
  );
}

export default StudentForm;