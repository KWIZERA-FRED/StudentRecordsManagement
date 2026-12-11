
from app import app
from models import Student, db

students = [
    ("23718/2024", "KWIZERA IYERA FRED", "kwizmemories@gmail.com", "Software Engineering", "Year 3", "Active"),
    ("23719/2024", "MUKAMANA GRACE", "grace.mukamana@gmail.com", "Computer Science", "Year 2", "Active"),
    ("23720/2024", "UWIMANA ERIC", "eric.uwimana@gmail.com", "Information Technology", "Year 1", "Active"),
    ("23721/2024", "NIYONZIMA DAVID", "david.niyonzima@gmail.com", "Software Engineering", "Year 4", "Active"),
    ("23722/2024", "MUKESHIMANA ALICE", "alice.mukeshimana@gmail.com", "Computer Science", "Year 3", "Active"),
    ("23723/2024", "HABIMANA JEAN", "jean.habimana@gmail.com", "Information Technology", "Year 2", "Inactive"),
    ("23724/2024", "UWASE DIANE", "diane.uwase@gmail.com", "Software Engineering", "Year 1", "Active"),
    ("23725/2024", "MUGISHA PATRICK", "patrick.mugisha@gmail.com", "Computer Science", "Year 4", "Active"),
    ("23726/2024", "IRADUKUNDA EMMANUEL", "emmanuel.iradukunda@gmail.com", "Information Technology", "Year 3", "Active"),
    ("23727/2024", "MUKAMANA BEATRICE", "beatrice.mukamana@gmail.com", "Software Engineering", "Year 2", "Inactive"),
    ("23728/2024", "NSENGIYUMVA PAUL", "paul.nsengiyumva@gmail.com", "Computer Science", "Year 1", "Active"),
    ("23729/2024", "UWIMANA CLARISSE", "clarisse.uwimana@gmail.com", "Information Technology", "Year 4", "Active"),
    ("23730/2024", "HATEGEKIMANA JAMES", "james.hategekimana@gmail.com", "Software Engineering", "Year 3", "Active"),
    ("23731/2024", "MUKARUTESI ESTHER", "esther.mukarutesi@gmail.com", "Computer Science", "Year 2", "Active"),
    ("23732/2024", "NDAYAMBAJE PETER", "peter.ndayambaje@gmail.com", "Information Technology", "Year 1", "Inactive"),
    ("23733/2024", "UWASE ANGELIQUE", "angelique.uwase@gmail.com", "Software Engineering", "Year 4", "Active"),
    ("23734/2024", "MUNYANEZA ROBERT", "robert.munyaneza@gmail.com", "Computer Science", "Year 3", "Active"),
    ("23735/2024", "NYIRAMANA OLIVE", "olive.nyiramana@gmail.com", "Information Technology", "Year 2", "Active"),
    ("23736/2024", "NSABIMANA FABIEN", "fabien.nsabimana@gmail.com", "Software Engineering", "Year 1", "Inactive"),
    ("23737/2024", "MUKAMANA CHANTAL", "chantal.mukamana@gmail.com", "Computer Science", "Year 4", "Active"),
]

with app.app_context():
    added = 0

    for student_id, name, email, course, year, status in students:
        existing = Student.query.filter_by(student_id=student_id).first()

        if existing:
            continue

        student = Student(
            student_id=student_id,
            name=name,
            email=email,
            course=course,
            year=year,
            status=status
        )

        db.session.add(student)
        added += 1

    db.session.commit()

    print("======================================")
    print(f" Successfully added {added} students!")
    print(f" Total students in database: {Student.query.count()}")
    print("======================================")
