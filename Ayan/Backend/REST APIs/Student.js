export class Student {
    constructor(id, name, course) {
        if (!id || !name || !course) {
            throw new Error("ID, Course aur Name zaroori hain!");
        }
        this.id = String(id);
        this.name = name;
        this.course = course;
    }
}
