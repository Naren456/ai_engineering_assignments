import { tool } from "langchain";
import { z } from "zod";
import { getUniversityInformation } from "../data/university.js";

export const getUniversityInformationTool = tool(
    ({ topic }) => {
        console.log(`[tool] get_university_information topic=${topic}`);
        return getUniversityInformation(topic);
    },
    {
        name: "get_university_information",
        description:
            "Look up official university policy information by topic. Available topics: attendance, examination, fees, library, assignments, scholarship. Use this for any university-specific fact (deadlines, attendance rules, exam dates, fee dates, library hours, late submission penalties, scholarships) instead of guessing.",
        schema: z.object({
            topic: z
                .string()
                .describe(
                    "University topic to look up, e.g. attendance, examination, fees, library, assignments, scholarship"
                ),
        }),
    }
);
