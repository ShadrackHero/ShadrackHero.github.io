
import { profile } from "../../data/profile.js";

import { education } from "../../data/education.js";

import { experience } from "../../data/experience.js";

import {
    certifications
} from "../../data/certifications.js";

import {
    normalizeText
} from "../utils/helpers.js";


export function getProfessionalProfile() {

    return profile;

}


export function getEducation() {

    return [...education];

}


export function getExperience() {

    return [...experience].sort((a, b) =>

        String(b.startDate).localeCompare(
            String(a.startDate)
        )

    );

}


export function getCertifications() {

    return [...certifications];

}


export function getCertificationCategories() {

    return [

        ...new Set(

            certifications.map(item => item.category)

        )

    ].sort();

}


export function queryCertifications({

    category = "All",

    query = ""

} = {}) {

    const tokens = normalizeText(query)
        .split(/\s+/)
        .filter(Boolean);

    return certifications.filter(item => {

        const categoryMatches =

            category === "All" ||
            item.category === category;

        const searchableText = normalizeText([

            item.title,
            item.issuer,
            item.category,
            item.type,
            item.credentialId

        ].filter(Boolean).join(" "));

        return categoryMatches &&

            tokens.every(token =>

                searchableText.includes(token)

            );

    });

}


export function formatProfessionalDate(value) {

    if (!value) return "Date not specified";

    const match = /^(\d{4})-(\d{2})$/.exec(value);

    if (!match) return String(value);

    const year = Number(match[1]);

    const month = Number(match[2]);

    if (month < 1 || month > 12) {
        return String(value);
    }

    return new Intl.DateTimeFormat("en-ZA", {

        month: "long",

        year: "numeric",

        timeZone: "UTC"

    }).format(

        new Date(Date.UTC(year, month - 1, 1))

    );

}


export function getProfessionalStatistics() {

    return {

        qualifications: education.length,

        completedQualifications:

            education.filter(item =>
                item.status === "Completed"
            ).length,

        experienceEntries: experience.length,

        credentials: certifications.length,

        credentialCategories:

            getCertificationCategories().length

    };

}
