//Override Method

class Teacher {
    constructor(name, subject) {
        this.name = name;
        this.subject = subject;
    }

    teach() {
        console.log(`${this.name} takes the ${this.subject} subject`);
    }
}

class Subject extends Teacher {

    teach() {
        console.log(`${this.name} takes the ${this.subject} subject`);
    }
}

const teacher = new Teacher("Prabha", "Computer Applications");
teacher.teach();

const subject = new Subject("Ram", "Mathematics");
subject.teach();