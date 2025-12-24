import { TFunction } from "i18next";
import { FullParentPathName, PointOfContact } from "./type";
import { summarizeDateStr } from "@/utils/date_time";

export const parseFullParentPathName = (fullParentPathName: string): FullParentPathName => {
    const regex = new RegExp("[^.]+", "g")
    const result = fullParentPathName.match(regex)
    return {
        departmentName: result?.[0],
    }
}

export const parseDateTime = (date: Date): { year?: string, month?: string, day?: string } => {
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "short", day: "numeric" }
    const formattedDate = date.toLocaleDateString("en-US", options).match(/^([A-Za-z]+)\s+([\d,2]+),\s+([\d,4]+)/);
    const year = formattedDate?.[3]
    const month = formattedDate?.[1]
    const day = formattedDate?.[2]
    return {
        year,
        month,
        day
    }
}

export const parsePostedDate = (postedDate: string, t: TFunction<"translation", undefined>): string => {
    const date = new Date(postedDate)
    const formattedDate = parseDateTime(date)

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const diffMiliseconds = today.getTime() - date.getTime();

    const postedDateStr = summarizeDateStr(diffMiliseconds, t)

    return `${formattedDate.month} ${formattedDate.day}, ${formattedDate.year} - ${postedDateStr}`
}

export const formattedDate = (date_str: string): string => {
    const date = new Date(date_str)
    const formattedDate = parseDateTime(date)
    return `${formattedDate.month} ${formattedDate.day}, ${formattedDate.year}`
}

export const parseDueDate = (dueDate: string, t: TFunction<"translation", undefined>): string => {
    const date = new Date(dueDate)
    const formattedDate = parseDateTime(date)

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const diffMiliseconds = today.getTime() - date.getTime()

    const dueDateStr = summarizeDateStr(diffMiliseconds, t)

    return `${formattedDate.month} ${formattedDate.day}, ${formattedDate.year} - ${dueDateStr}`
}

export const parsePlaceOfPerformance = (placeOfPerformance: any): string => {
    return `${placeOfPerformance?.country.name}`
}

export const parseOfficeAddress = (officeAddress: any): string => {
    return officeAddress ? `${officeAddress.city}, ${officeAddress.state} ${officeAddress.zipcode}, ${officeAddress.countryCode}` : ""
}

export const parsePrimaryContact = (pointOfContact: PointOfContact[]): PointOfContact | undefined => {
    const primaryContact = pointOfContact.find((contact: PointOfContact) => {
        return contact.type === "primary"
    }) || pointOfContact[0];
    return primaryContact
}