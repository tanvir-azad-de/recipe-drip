import { useState, useCallback, useEffect } from 'react';
import { SearchFilterTypes } from '@/app/types/search/filters';
import { debounce } from '@/app/utils/debounce';
import { useRecipes } from '@/app/hooks/useRecipes';
import { useToggle } from '../../../hooks/useToggle';
import { useRouter, useSearchParams } from 'next/navigation';
import { usePathname } from 'next/navigation';
import { defaultSelectedValues } from '../constants/defaultSelectedValues';
import { generateSearchUrl } from '@/app/features/search/utils/generateSearchUrl';

export const useSearch = () => {
    const router = useRouter();
    const pathName = usePathname();
    const searchParams = useSearchParams()

    const [selectedValues, setSelectedValues] = useState<SearchFilterTypes>(defaultSelectedValues);
    const { data, loading,errorMsg, setData } = useRecipes(generateSearchUrl(selectedValues));
    const { value: isOpen, toggle: toggleDrawer } = useToggle();

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedFetch = useCallback(

        debounce((selectedValues: SearchFilterTypes) => {
            if (selectedValues.query.length > 0) {
                const nextUrl = pathName + "?" + generateSearchUrl(selectedValues);
                const currentUrl = searchParams.toString().length > 0
                    ? `${pathName}?${searchParams.toString()}`
                    : pathName;

                if (nextUrl !== currentUrl) {
                    router.replace(nextUrl)
                }

            } else {
                const currentUrl = searchParams.toString().length > 0
                    ? `${pathName}?${searchParams.toString()}`
                    : pathName;

                if (currentUrl !== pathName) {
                    router.replace(pathName)
                }
                setData([]);
            }
        }, 500),
        [router, pathName, searchParams, setData]
    );

    useEffect(() => {
        const updates: Partial<SearchFilterTypes> = {};

        for (const key of Object.keys(defaultSelectedValues) as Array<keyof SearchFilterTypes>) {
            const element = searchParams.get(key)
            if (element) {
                if (key === "titleMatch") {
                    updates[key] = element === "true";
                } else if (key === "maxReadyTime" || key === "minServings" || key === "maxServings") {
                    updates[key] = Number.parseInt(element, 10);
                } else {
                    updates[key] = element;
                }
            }
        }

        setSelectedValues(prev => {
            const next = { ...prev, ...updates };
            const hasChanges = (Object.keys(next) as Array<keyof SearchFilterTypes>)
                .some((key) => next[key] !== prev[key]);

            return hasChanges ? next : prev;
        });
    }, [searchParams])


    useEffect(() => {
        if (!isOpen) {
            debouncedFetch(selectedValues);
        }

    }, [selectedValues, isOpen, debouncedFetch]);

    return {
        selectedValues,
        setSelectedValues,
        data,
        errorMsg,
        isOpen,
        toggleDrawer,
        loading
    };
};

