export interface UniversityInfo {
    topic: string;
    information: string;
}

// Fictional starter data for the assignment.
export const universityInformation: UniversityInfo[] = [
    {
        topic: "attendance",
        information: "Students must maintain a minimum attendance of 75%.",
    },
    {
        topic: "examination",
        information: "End-term examinations begin on December 15.",
    },
    {
        topic: "fees",
        information: "The semester fee payment deadline is December 5.",
    },
    {
        topic: "library",
        information: "The library is open from 8 AM to 10 PM.",
    },
    {
        topic: "assignments",
        information: "Late submissions carry a penalty of 10% per day.",
    },
    {
        topic: "scholarship",
        information:
            "Students with a CGPA above 9 are eligible to apply for a merit scholarship.",
    },
];

export function getUniversityInformation(topic: string): string {
    const normalized = topic.trim().toLowerCase();
    const match = universityInformation.find(
        (item) => item.topic === normalized
    );

    return match
        ? match.information
        : `No information available for "${topic}".`;
}
