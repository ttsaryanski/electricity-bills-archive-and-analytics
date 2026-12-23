"use client";

import { useEffect, useState } from "react";

import { toast } from "sonner";

const SearchBillForm = ({
    defaultValue,
    error,
    initialSearchType,
}: {
    defaultValue?: number;
    error?: string;
    initialSearchType: "year" | "month";
}) => {
    const [searchType, setSearchType] = useState(initialSearchType);
    const isQueryError =
        error?.toLowerCase().includes("year") ||
        error?.toLowerCase().includes("month");

    useEffect(() => {
        if (error && !isQueryError) {
            toast.error(error);
        }
    }, [error, isQueryError]);

    return (
        <>
            <form
                className="bills search-form flex flex-col gap-2"
                action="/bills"
                method="GET"
            >
                <div>
                    <input
                        type="radio"
                        name="searchType"
                        value="year"
                        checked={searchType === "year"}
                        onChange={() => setSearchType("year")}
                    />{" "}
                    <span className="text-sm text-gray-500">Year</span>
                    <input
                        className="ml-2"
                        type="radio"
                        name="searchType"
                        value="month"
                        checked={searchType === "month"}
                        onChange={() => setSearchType("month")}
                    />{" "}
                    <span className="text-sm text-gray-500">Month</span>
                </div>

                <div className="flex gap-2">
                    <input
                        name="query"
                        type="number"
                        defaultValue={defaultValue}
                        placeholder={`Search bills by ${searchType === "year" ? "year" : "month (1-12)"}`}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                    />
                    <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                        Search
                    </button>
                </div>
            </form>
            {isQueryError && (
                <p className="text-red-500 text-xs mt-2">{error}</p>
            )}
        </>
    );
};

export default SearchBillForm;
