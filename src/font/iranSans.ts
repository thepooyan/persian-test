import localFont from "next/font/local"

export const iranSansFont = localFont({
    src: [
        {
        path: "./IRANSansWeb/Woff2/IRANSansXFaNum-Medium.woff2",
        weight: "500",
        style: "normal",
        },
        {
        path: "./IRANSansWeb/Woff2/IRANSansXFaNum-DemiBold.woff2",
        weight: "600",
        style: "normal",
        },
        {
        path: "./IRANSansWeb/Woff2/IRANSansXFaNum-Bold.woff2",
        weight: "700",
        style: "normal",
        },
    ],
    variable: "--font-iransans",
    display: "swap",
})